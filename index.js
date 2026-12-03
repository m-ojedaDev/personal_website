// template_rtnlprm
// service_q0819qe
// ustfkhfZgW_TNfz_-

function contact() {
    event.preventDefault();
    const loading = document.querySelector('.model__overlay--loading')
    const success = document.querySelector('.model__overlay--success')
        loading.classList += " modal__overlay--visible"
    emailjs
        .sendForm(
        'template_rtnlprm',
        'service_q0819qe',
            event.target,
            'ustfkhfZgW_TNfz_-'
    ).then(() => {
            throw new Error("error")
            loading.classList.remove("modal__overlay--visible")
            success.classList += " modal__overlay--visible"
        }).catch(() => {
            loading.classList.remove("modal__overlay--visible")
            alert(
                "The email service is temporarily unavailable. Please reach out to me via email at: mario_aob@yahoo.com"
            )
        })
}