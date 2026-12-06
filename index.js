let isModalOpen = false;
let contrastToggle = false;
const scaleFactor = 1 / 20;

function moveBackground(event) {
    const shapes = document.querySelectorAll(".shape")
    const x = event.clientX * scaleFactor;
    const y = event.clientY * scaleFactor;

    for (let i = 0; i < shapes.length; i++) {
        const isOdd = i % 2 !== 0;
        const boolInt = isOdd ? -1 : 1;
        shapes[i].style.transform = `translate(${x * boolInt}px, ${y * boolInt}px)`;
        
    }
}


function toggleContrast() {
    contrastToggle = !contrastToggle;
    if (contrastToggle) {
            document.body.classList += " dark-theme"
    }
    else {
        document.body.classList.remove("dark-theme")
    }

}

async function contact(event) {
    event.preventDefault();
    const loading = document.querySelector('.modal__overlay--loading');
    const success = document.querySelector('.modal__overlay--success');
    loading.classList.add("modal__overlay--visible");

    try {
        await emailjs.sendForm(
            'service_q0819qe',
            'template_u7um64n',
            event.currentTarget
        );
        success.classList.add("modal__overlay--visible");
    } catch (error) {
        console.error("Unable to send contact form:", error);
        const reason = error?.text || error?.message || "Unknown error.";
        alert(
            `The email service could not send your message: ${reason} Please reach out to me via email at: mario_aob@yahoo.com`
        );
    } finally {
        loading.classList.remove("modal__overlay--visible");
    }
}

function toggleModal() {
    if (isModalOpen) {
        isModalOpen = false
        return document.body.classList.remove("modal--open")
    }
    isModalOpen = true;
        document.body.classList += " modal--open"
    }