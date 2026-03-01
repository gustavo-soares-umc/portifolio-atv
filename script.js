const projetos = document.querySelectorAll(".emProducao");

projetos.forEach(function(projeto){
    projeto.addEventListener("click", function (e){
        e.preventDefault();
        alert("Projeto em produção");
    });
});