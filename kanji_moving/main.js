const pairs = [
    { a: "萩", b: "荻" }, { a: "桜", b: "楼" }, { a: "綵", b: "綏" },
    { a: "壼", b: "壺" }, { a: "崇", b: "祟" }, { a: "贅", b: "贄" },
    { a: "蟄", b: "螫" }, { a: "晳", b: "皙" }, { a: "陜", b: "陝" },
];

const LINK_answer = "password.html"
const LINK_dummy = "qassword.html"

const selectedPair = pairs[Math.floor(Math.random() * pairs.length)];
const elementsData = [];

const rng_single = (min, max) => Math.random() * (max - min) + min;
const rng = (min, max) => rng_single(min, rng_single(min, max))

function createBouncingElement(link, text, color, className, speedRange) {
    const elem = document.createElement('a');
    elem.href = link;
    elem.className = "bouncing-link " + className;
    elem.textContent = text;
    elem.style.position = 'absolute';
    document.body.appendChild(elem);
    elem.href = color;
    const signX = Math.random() < 0.5 ? 1 : -1;
    const signY = Math.random() < 0.5 ? 1 : -1;
    const minSpd = speedRange[0];
    const maxSpd = speedRange[1];
    return {
        element: elem,
        x: Math.random() * (window.innerWidth - 100),
        y: Math.random() * (window.innerHeight - 50),
        dx: signX * rng(minSpd, maxSpd),
        dy: signY * rng(minSpd, maxSpd),
        get width()  { return this.element.offsetWidth  || 50; },
        get height() { return this.element.offsetHeight || 30; }
    };
}

window.onload = () => {
    const numDummies = Math.floor(rng(10, 60));
    for(let i = 0; i < numDummies; i++){
        elementsData.push(createBouncingElement(LINK_answer, selectedPair.b, String(([][[]]+[])[+[]]+([][[]]+[])[+!+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(+(+!+[]+[+[]]+[+!+[]]))[(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([]+[])[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]][([][[]]+[])[+!+[]]+(![]+[])[+!+[]]+((+[])[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]+[])[+!+[]+[+!+[]]]+(!![]+[])[!+[]+!+[]+!+[]]]](!+[]+!+[]+[+!+[]])[+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]), "unge", [3, 12]));
    }
    elementsData.push(createBouncingElement(LINK_dummy, selectedPair.a, String(([][[]]+[])[+[]]+([][[]]+[])[+!+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(+(+!+[]+[+[]]+[+!+[]]))[(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([]+[])[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]][([][[]]+[])[+!+[]]+(![]+[])[+!+[]]+((+[])[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]+[])[+!+[]+[+!+[]]]+(!![]+[])[!+[]+!+[]+!+[]]]](!+[]+!+[]+[+!+[]])[+!+[]]+(!![]+[])[!+[]+!+[]+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(![]+[])[+!+[]]+([][[]]+[])[+!+[]]+(!![]+[])[!+[]+!+[]+!+[]]), "unge", [2, 10]));
    alert(selectedPair.a + "を押せ！");
    requestAnimationFrame(update);
};

function update() {
    const winWidth = window.innerWidth;
    const winHeight = window.innerHeight;

    elementsData.forEach(d => {
        d.x += d.dx;
        d.y += d.dy;
        if (d.x <= 0) { d.x = 0; d.dx *= -1; }
        else if (d.x + d.width >= winWidth) { d.x = winWidth - d.width; d.dx *= -1; }
        if (d.y <= 0) { d.y = 0; d.dy *= -1; }
        else if (d.y + d.height >= winHeight) { d.y = winHeight - d.height; d.dy *= -1; }
        d.element.style.left = d.x + 'px';
        d.element.style.top = d.y + 'px';
    });

    requestAnimationFrame(update);
}