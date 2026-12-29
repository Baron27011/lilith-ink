const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Dziękujemy za zainteresowanie Lilith Ink! To formularz demonstracyjny. Dane nie zostały wysłane.");

    form.reset();
});