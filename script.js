let outScreen = document.querySelector('.output input');
mode = 'calc';

function insert(num) {
    outScreen.value += num;
    if (mode == 'equal') {
        outScreen.value = '';
        outScreen.value += num;
        mode = 'calc';
    };
};

function clr() {
    outScreen.value = '';
};

function del() {
    outScreen.value = outScreen.value.slice(0, -1);
    if (mode == 'equal') {
        outScreen.value = '';
    };
};
function calc() {
    try {
        outScreen.value = eval(outScreen .value);
        mode = 'equal';
    } catch (err) {
        outScreen.value = 'INVALID';
        mode = 'equal';
    };
};

let menuIcon = document.querySelector('.icon');
menu = document.querySelector('.menu');

menuIcon.onclick =  function() {
    menu.classList.toggle('open');
};

let blueTheme = document.querySelector('.blue');
greenTheme = document.querySelector('.green');
redTheme = document.querySelector('.red');
yellowTheme = document.querySelector('.yellow');
purpleTheme = document.querySelector('.purple');

blueTheme.onclick = function() {
    document.body.classList.remove('green');
    document.body.classList.remove('red');
    document.body.classList.remove('yellow');
    document.body.classList.remove('purple');
    document.body.classList.add('blue');
    menu.classList.remove('open');
};

greenTheme.onclick = function() {
    document.body.classList.remove('blue');
    document.body.classList.remove('red');
    document.body.classList.remove('yellow');
    document.body.classList.remove('purple');
    document.body.classList.add('green');
    menu.classList.remove('open');
};

redTheme.onclick = function() {
    document.body.classList.remove('blue');
    document.body.classList.remove('green');
    document.body.classList.remove('yellow');
    document.body.classList.remove('purple');
    document.body.classList.add('red');
    menu.classList.remove('open');
};

yellowTheme.onclick = function() {
    document.body.classList.remove('blue');
    document.body.classList.remove('green');
    document.body.classList.remove('red');
    document.body.classList.remove('purple');
    document.body.classList.add('yellow');
    menu.classList.remove('open');
};

purpleTheme.onclick = function() {
    document.body.classList.remove('blue');
    document.body.classList.remove('green');
    document.body.classList.remove('red');
    document.body.classList.remove('yellow');
    document.body.classList.add('purple');
    menu.classList.remove('open');
};
