configurações basicas de inicialização:

instalação do gulp e inicialização do npm 
create new terminal > npm init --yes > npm install --save-dev gulp gulp-sass sass

.gitignore
pastas e arquivos que não queremos que sejam enviados para o nosso github
crie um arquivo chamado .gitignore e dentro dele digite o seguinte:
node_modules (pasta pesada)
dist (colocamos esta pasta também pois sempre ela é gerada em todo novo download)

gulpfile configuração e testes
crie o arquivo gulpfile.js
dentro dele digite as funções desejadas:
função de teste do gulp
function testeGulp(cb){
    console.log("olá mundo");
}//cb é o callbeck

exports.default = testeGulp

configurando o gulp no .json
"scripts"{
    "build":"gulp"

}

configurando o gulp e o sass no gulp 
1 const gulp = requere('gulp')
2 const sass = requere('gulp-sass')(require('sass'))

function styles(){
    return gulp.src('./src/styles/*.scss')//essa função recupera os arquivos
    //o pipe encadeia
        .pipe(sass({outputStyles:'compressed'}))//agora estamos chamando a função sass//os arquivos já saem comprimidos
        .pipe (gulp.dest('./dist/css'));//dest é onde os arquivos serão armazenados
}//tem por finalidade ser as configurações de estilização do site envolvendo o sass e o css no gulp

exportando funções, quando você exporta uma função, você está dizendo ao gulp que aquelas funções estão disoniveis para serem chamadas via linha de comando.
exports.default = styles;
19 exports.watch = function(){
    gulp.watch('./src/styles/*.scss',gulp.paralell('styles'))//paralell significa que as funções informadas deve er execultadas em paralelo e não uma depois da outra
    //primeiro informamos onde ele deve observar e depois 
    //qual função
     //deve ser executada
    //o gulp.watch é um observador, que tem por objetivo executar as funções que estão nele presende, quando 
    //precionarmos ctrl + s e tiver alguma nova alteção nos arquivos que ele foi designado a observar
}


minificação de imagens
terminal> npm install --save-dev gulp-imagenin@7.1.0
configuração no gulpfile:
3 const imagemin = require('gulp-imagemin');

11 function images(){
    return gulp.scr('./src/images/**/*')//origem
    .pipe(imagemin())//função pipe=encadeamento
    .pipe(gulp.dest('./dist/images'))//destino
}

exports.default, tem por objetivo  informar as função que serão execultadas quando escrevermos a linha de comando "build":
17 exports.default = gulp.parallel(styles, images);

configurando o watch no .json
srcipts{
    "dev":"gulp watch"
}


como executar o gulp watch: 
executa-se via linha de comando digitando:  npm run dev 
para parar ctrl + c
