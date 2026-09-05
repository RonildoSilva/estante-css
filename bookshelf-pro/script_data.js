var livros = [
    {
        nome: 'Arquitetura Limpa: o Guia do Artesão Para Estrutura e Design de Software', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41T8NdKFqEL._SX352_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 67.12
    },
    
    {
        nome: 'Microsserviços Prontos Para a Produção: Construindo Sistemas Padronizados em uma Organização de Engenharia de Software',
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51QKWGgl2rL._SX347_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 42.50},
    {
        nome: 'O Codificador Limpo ', imagem: 'https://images-na.ssl-images-amazon.com/images/I/41MtioCZaEL._SX359_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 48.90
    },
    {
        nome: 'Introdução ao SEO: Seu Guia Rápido às Práticas Eficientes de SEO', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51W3c0Zp7hL._SX347_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 31.39
    },
    {
        nome: 'Design de Microsserviços com Django: uma Visão Geral das Ferramentas e Práticas', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41GDS2da3XL._SY344_BO1,204,203,200_QL70_ML2_.jpg', 
        data:'', 
        preco: 37.77
    },
    {
        nome: 'Integração Contínua com Jenkins: Automatize o Ciclo de Desenvolvimento, Testes e Implantação de Aplicações', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41FVC-HOAhL._SY344_BO1,204,203,200_QL70_ML2_.jpg', 
        data:'', 
        preco: 29.82
    },
    {
        nome: 'Padrões JavaScript', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51ZL3TV7D1L._SY344_BO1,204,203,200_QL70_ML2_.jpg', 
        data:'', 
        preco: 42.49
    },
    {
        nome: 'Node Essencial', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41FV8A9+kEL._SY344_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 35.79
    },
    {
        nome: 'Extreme Programming: Aprenda Como Encantar Seus Usuários Desenvolvendo Software com Agilidade e Alta Qualidade', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51rn1UEG0gL._SX345_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 45.72
    },
    {
        nome: 'Web Services RESTful: Aprenda a Criar web Services RESTful em Java na Nuvem do Google', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41cMIQ+jrVL._SX346_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 56.13
    },
    {
        nome: 'Definindo Escopo em Projetos de Software', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51gTTXmNxML._SX346_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 25.84
    },
    {
        nome: 'Descomplicando o Docker', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41NLK2VMPHL._SX347_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 45.76
    },
    {
        nome: 'Introdução ao JSON: Um Guia Para JSON que vai Direto ao Ponto', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51GTIoGUHfL._SX346_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 30.09
    },
    {
        nome: 'Flutter na Prática: Melhore seu Desenvolvimento Mobile com o SDK Open Source Mais Recente do Google', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41EACuSeCvL._SX347_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 82.69
    },
    {
        nome: 'React - Aprenda Praticando: Desenvolva Aplicações web Reais com uso da Biblioteca React e de Seus Módulos Auxiliares', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51ATqZkXSzL._SX363_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 46.56
    },
    {
        nome: 'Amazon Web Services em Ação', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/512T1TiqvjL._SX357_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 73.99
    },
    {
        nome: 'Introdução à Linguagem Go: Crie Programas Escaláveis e Confiáveis', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/515odFIsxTL._SX347_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 33.06
    },
    {
        nome: 'Construindo uma Aplicação E-Commerce com MEAN: Desenvolva uma Aplicação de E-Commerce do Começo ao Fim, em Tempo Real, Usando MEAN', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51zoYi4SGzL._SX357_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 55.96
    },
    {
        nome: 'Sun Certified - Java Programmer', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41rfJnT5miL._SX330_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 36.05
    },
    {
        nome: 'Manual de DevOps: como obter agilidade, confiabilidade e segurança em organizações tecnológicas ', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51+GkBTbmeL._SX351_BO1,204,203,200_.jpg', data:'', 
        preco: 65.99
    },
    {
        nome: 'Sprint a Sprint: Erros e acertos na transformação cultural de um time ágil ', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41Ag2LRYrjL._SX332_BO1,204,203,200_.jpg', data:'', 
        preco: 27.13
    },
    {
        nome: 'Treinamento de equipes ágeis: Um guia para scrum masters, agile coaches e gerentes de projeto em transição ', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51wt92yAU7L._SX352_BO1,204,203,200_.jpg', data:'', 
        preco: 55.90
    },
    {
        nome: 'As Leis Fundamentais do Projeto de Software: a Ciência do Desenvolvimento de Software ', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/5176M9pHBfL._SX341_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 33.70
    },
    {
        nome: 'Padrões de Projetos: Soluções Reutilizáveis de Software Orientados a Objetos ', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51bO3rI8hEL._SX348_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 113.00
    },
    {
        nome: 'Migrando Sistemas Monolíticos Para Microsserviços: Padrões Evolutivos Para Transformar seu Sistema Monolítico', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51kKwi26xXL._SX357_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 58.09
    },
    {
        nome: 'Refatoração: Aperfeiçoando o Design de Códigos Existentes', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/4125lRe2M9L._SX347_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 84.62
    },
    {
        nome: 'Sprint. O Método Usado no Google Para Testar e Aplicar Novas Ideias em Apenas Cinco Dias', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51sm8gaU17S._SX322_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 29.89
    },
    {
        nome: 'Desenvolvimento ágil limpo: de volta às origens: Volume 1 ', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41092NmnMkL._SX355_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 59.90
    },
    {
        nome: 'Scrum essencial: um guia prático para o mais popular processo ágil', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51vIKsKcwML._SX348_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 76.90
    },
    {
        nome: 'Android Essencial com Kotlin', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41DU3VRj7fL._SY344_BO1,204,203,200_QL70_ML2_.jpg', 
        data:'', 
        preco: 121.90,
        ano: 2018
    },
    {
        nome: 'Trabalho Eficaz com Código Legado', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51LUqy2FcnL._SX348_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 39.99,
        ano: 2013
    },
    {
        nome: 'Teste de Desempenho com JMeter 3: Melhore o Desempenho de sua Aplicação web ', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/418GqbsYmCL._SY344_BO1,204,203,200_QL70_ML2_.jpg', 
        data:'', 
        preco: 48.06, 
        ano: 2017
    },
    {
        nome: 'Sun Certified - Java Programmer', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41rfJnT5miL._SX330_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 36.05, 
        ano: 2010
    },
    {
        nome: 'Construindo uma Aplicação E-Commerce com MEAN: Desenvolva uma Aplicação de E-Commerce do Começo ao Fim, em Tempo Real, Usando MEAN', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51zoYi4SGzL._SX357_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 55.96, 
        ano: 2016
    },
    {
        nome: 'Asp.Net 2.0 Web Parts Em Ação', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41m4jfL-lML._SX346_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 60.33, 
        ano: 2008
    },
    {
        nome: 'Silverlight 2 em Ação', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51SG2ygvIKL._SX344_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 51.26, 
        ano: 2009
    },
    {
        nome: 'IOS 4 em Ação. Exemplos e Soluções Para Iphone e Ipad', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41InXdh7LVL._SX347_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 95.59, 
        ano: 2012
    },
    {
        nome: 'Flex 4 Avançado', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51uTZXZkdrL._SX354_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 82.14, 
        ano: 2011
    },
    {
        nome: 'Certificação LPI-1 101 102: Linux New Media', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51B7%2BYwVUXL._SX342_SY445_QL70_ML2_.jpg', 
        data:'', 
        preco: 93.70, 
        ano: 2015 
    },
    {
        nome: 'Certificação lPI 2 201-202', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51stYUepHNL._SX348_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 127.00, 
        ano: 2013 
    },
    {
        nome: 'Lean Inception: Como alinhar pessoas e construir o produto certo', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41bO5e-g6wL._SX345_BO1,204,203,200_.jpg', 
        data: '', 
        preco: 27.68, ano: 2018
    },
    {
        nome: 'Kubernetes Básico: Mergulhe no Futuro da Infraestrutura', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41cIxu9yEWL._SX347_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 60.83, ano: 2020 
    },
    {
        nome: 'Fundamentos de Sass e Compass: CSS com Superpoderes', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41-WZ1Fj-5L._SX347_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 32.57, ano: 2016
    },
    {
        nome: 'CSS Grid Layout: Criando Layouts CSS Profissionais', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/4151LGSaDxL._SX357_BO1,204,203,200_.jpg', 
        data:'', 
        preco: 34.64, ano: 2017
    },
    {
        nome: 'Construindo Aplicações com NodeJS', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41JZ7YfrH2S._SX363_BO1,204,203,200_.jpg', data:'', preco: 51.00, ano: 2021 
    },
    {
        nome: 'HTML5: a Linguagem de Marcação que Revolucionou a Web', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41xusrRpKFL._SX361_BO1,204,203,200_.jpg', data:'', preco: 59.96, ano: 2014
    },
    {
        nome: 'Gerência de Configuração com Puppet: Aprenda a Gerenciar a Configuração de Aplicações e Serviços com Puppet', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41lEvkNSU4L._SX346_BO1,204,203,200_.jpg', data:'', preco: 40.68, ano: 2017
    },
    {
        nome: 'Storytelling com dados: Um guia sobre visualização de dados para profissionais de negócios', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/415-VVV32cL._SX352_BO1,204,203,200_.jpg', data:'', preco: 46.75, ano: 2019
    },
    {
        nome: 'Código limpo: Habilidades práticas do Agile Software', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/4153E2zZmTS._SX350_BO1,204,203,200_.jpg', data:'', preco: 59.66, ano: 2009
    },
    {
        nome: 'Java efetivo: as melhores práticas para a plataforma Java', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51TLbX9OSnL._SX352_BO1,204,203,200_.jpg', data:'', preco: 47.74, ano: 2019
    },
    {
        nome: 'Algoritmos', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/41kpSriKj0L._SX398_BO1,204,203,200_.jpg', data:'', preco: 0, ano: 2009
    },
    {
        nome: 'Domain-Driven Design: Atacando as complexidades no coração do software', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51HGF9mg6iL._SX323_BO1,204,203,200_.jpg', data:'', preco: 0, ano: 2016
    },
    {
        nome: 'Product Backlog Building: Um guia prático para criação e refinamento de backlog para produtos de sucesso', 
        imagem: 'https://images-na.ssl-images-amazon.com/images/I/51LXEc+VhPS._SX332_BO1,204,203,200_.jpg', data:'', preco: 0, ano: 2021
    }
    /**
    {
        nome: '', 
        imagem: '', data:'', preco: 0, ano: 
    },
    {
        nome: '', 
        imagem: '', data:'', preco: 0
    },
    {
        nome: '', 
        imagem: '', data:'', preco: 0
    }, 
    */   
];


window.onload = function(){

    function compare( a, b ) {
        if ( a.nome < b.nome ){
          return -1;
        }
        if ( a.nome > b.nome ){
          return 1;
        }
        return 0;
      }

    console.log('Onload disparado');
    $('#quantidade_livros').html(livros.length + ' Exemplares');
    
    $('#livros').empty();

    var soma = 0;
    for (var livro in livros.sort()){

        console.log(livros[livro].preco);
        soma += livros[livro].preco;

        $('#livros').append(`<li><img src="`+livros[livro].imagem+`" alt=""></li>`);
    }

    //$('#preco_total').html('R$ ' + soma);

    console.log(soma);

}