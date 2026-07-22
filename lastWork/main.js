
function logoclcik() {
    // location.reload();
    let body = document.getElementById('body1');
    let bodyvalue = true;

    if (bodyvalue = true) {
        body.style.background = 'red';

        bodyvalue = false;
    }
    else {
        body.style.background = 'black';
        bodyvalue = true;
    }
}

const lenis = new Lenis();

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);