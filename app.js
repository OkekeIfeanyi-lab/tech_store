app.put("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);
    const updatedFields = req.body;

    const product = products.find(item => item.id === productId);

    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
});