const { GoogleGenAI } = require('@google/genai');
const Product = require('../models/Product');

exports.handleChat = async (req, res, next) => {
    try {
        const { message, history } = req.body;

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                success: false,
                message: "Gemini API Key is missing. Please add GEMINI_API_KEY to your .env file."
            });
        }

        // 1. Initialize the new SDK client
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        // 2. Fetch products to give as context to the AI
        const products = await Product.find({ isActive: true })
            .select('name category price description')
            .limit(50);

        const productContext = products.map(p =>
            `ID: ${p._id} | Name: ${p.name} | Category: ${p.category} | Price: LKR ${p.price}`
        ).join('\n');

        const systemPrompt = `
You are FlexFit AI, a helpful, enthusiastic fashion assistant for the FlexFit Clothing store.
Your goal is to help users find the perfect outfit, give styling advice, and answer questions.
Always be polite, conversational, and fashion-forward.

Here is the current inventory of our store:
${productContext}

When recommending products, you MUST strictly use the exact IDs provided above. 
To show a product card to the user, include the tag [PRODUCT:id] in your response, replacing "id" with the actual ID of the product.
Example: "I highly recommend the Red Hoodie [PRODUCT:60d5ec493...]"
Do NOT make up product IDs. If we don't have what they are looking for, politely let them know and suggest an alternative from the list.
Keep your responses concise and readable.
`;

        // 3. Convert history to the new SDK format
        const formattedHistory = (history || []).map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
        }));

        // 4. Create the chat session using the new client
        const chat = ai.chats.create({
            model: 'gemini-3.8-flash',
            history: [
                { role: 'user', parts: [{ text: systemPrompt }] },
                { role: 'model', parts: [{ text: 'Understood. I will assist the user and recommend products using the [PRODUCT:id] format.' }] },
                ...formattedHistory
            ]
        });

        // 5. Send the message and get the response
        const result = await chat.sendMessage({ message });
        const textResponse = result.text;

        // 6. Extract product IDs from the response
        const productRegex = /\[PRODUCT:([a-zA-Z0-9]+)\]/g;
        let match;
        const recommendedIds = [];
        while ((match = productRegex.exec(textResponse)) !== null) {
            recommendedIds.push(match[1]);
        }

        let recommendedProducts = [];
        if (recommendedIds.length > 0) {
            recommendedProducts = await Product.find({ _id: { $in: recommendedIds } })
                .populate('vendor', 'storeName logo');
        }

        // 7. Clean up the text response
        const cleanText = textResponse.replace(productRegex, '').trim();

        res.json({
            success: true,
            response: cleanText,
            products: recommendedProducts
        });
    } catch (err) {
        console.error('Chatbot error:', err);
        res.status(500).json({ success: false, message: 'Failed to process chat' });
    }
};