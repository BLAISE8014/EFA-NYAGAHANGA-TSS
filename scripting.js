function sendMail(){
    const templateParams={
        name: document.getElementById("name").Value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
    }
    emailjs
    .send("service_ziv64qt","template_takqop8",templateParams)
    .then(()=> alert("Email Sent!!")
.catch(()=> alert("Email not sent")));
}