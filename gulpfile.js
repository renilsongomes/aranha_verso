const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const mozjpeg = require('imagemin-mozjpeg');
const optipng = require('imagemin-optipng');


function styles(){
    return gulp.src('./src/styles/*.scss')
    .pipe (sass({outputStyles:'compressed'}))
    .pipe(gulp.dest('./dist/css'))
}


function images(){
    return gulp.src('./src/images/**/*', { encoding: false })
    //com essa função conseguimos ter o retorno de qualquer arquivo scss;
    //no entanto com essa função ainda não é a compilação do sass;
    .pipe(imagemin([
            mozjpeg({ quality: 75, progressive: true }),
            optipng({ optimizationLevel: 5 })
        ]))    
    //para poder compilar o sass utilizamos está função anterior;
    //.pipe faz a encadiação da função 
    //faz com  que os nossos arquivos css será comprimido; 
    //precisamos enviar esses arquivos já comprimido para  uma pasta, para isso digite o seguinte comando:
    .pipe(gulp.dest('./dist/images'));
}


exports.default = gulp.parallel(styles, images);//exportações do comando build

exports.watch = function(){gulp.watch('./src/styles/*.scss',gulp.parallel(styles))}