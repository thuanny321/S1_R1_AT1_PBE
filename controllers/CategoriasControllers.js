import CategoriasModels from '../models/CategoriasModels.js';
import Categorias from '../models/CategoriasModels.js'

async function index(req, res) {
    try {
        const categorias = await Categorias.getAllCategorys();
        return res.json(categorias);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Erro ao buscar categorias" });
    }
}

async function store(req, res) {
    try {
        const categorias = req.body;
        console.log(categorias)
        await Categorias.createCategory(categorias)
        res.status(201).json({ message: "Categoria cadastrado com sucesso!" });
    } catch (error) {
        res.status(500).json({ error: "Erro ao criar categoria" });
    }
}

async function update(req, res) {
    try {
        const { id } = req.params;
        const categoria = req.body;

        await CategoriasModels.updateCategory(id, categoria);
        res.status(201).json({ message: "Categorias atualizado com sucesso!" })
    } catch (error) {
        res.json({ error: "Erro ao atualizar categoria!" })
    }
}

async function destroy(req, res) {
    try {
        const { id } = req.params;

        await CategoriasModels.deleteCategory(id);
        res.status(200).json({ message: "Categoria removido com sucesso!" })
    } catch (error) {
        res.json({ message: "Erro ao remover Categoria!" })
    }
}

export default { index, store, update, destroy }