const express = require("express");
const app = express();
const PORT = 8081;
const pathFile = "./cadastroLivros.json";

const fs = require("fs");

app.use(express.json());

app.post("/livros", (req, res) => {
    try {
        const { tituloLivro, autor, anoPublicacao, qtdExemplares } = req.body;

        if (tituloLivro == "" || tituloLivro == undefined || autor == "" || autor == undefined || isNaN(anoPublicacao) || anoPublicacao == "" || anoPublicacao == undefined || isNaN(qtdExemplares) || qtdExemplares == "" || qtdExemplares == undefined) {

            res.status(400).json({ error: " Tipo de arquivo Inválido" });
        };

        const livro = {
            tituloLivro: tituloLivro,
            autor: autor,
            anoPublicacao: anoPublicacao,
            qtdExemplares: qtdExemplares
        };

        const data =
            fs.readFileSync(pathFile, "utf-8");
        const livros = JSON.parse(data);

        livros.push(livro);

        fs.writeFileSync(pathFile, JSON.stringify(livros, null, 4));

        res.status(201).json({
            message: "Livro cadastrado com sucesso!",
            livro: livro
        });


    } catch (error) {
        console.error("Erro ao cadastrar livros:", error);

        res.status(500).json({ erro: "Erro interno no servidor ao cadastrar livro!" });
    }
});

app.get("/livros", (req,res)=> {

    const data = fs.readFileSync(pathFile,"utf-8");

    let livros = JSON.parse(data);

    const {titulo} = req.query;

    if(titulo) {
        livros = livros.filter(livro => livro.tituloLivro.toLowerCase().includes(titulo.toLowerCase()));
        
    }

    res.status(200).json(livros);
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});