document.addEventListener('DOMContentLoaded', () => {
  document.getElementById("signup_submit").addEventListener("click", async e => {
    e.preventDefault();

    const sign_up_form = document.getElementById("signup_info");
    const email_id = document.getElementById("signup_email").value.trim();
    const username = document.getElementById("signup_username").value.trim();
    const password = document.getElementById("signup_password").value.trim();

    const new_user = {
      email_id: email_id,
      username: username,
      password: password
    };

    if(await checkDuplicate(email_id)) {
      sign_up_form.reset();
      return;
    }

    try {
      const response = await fetch("/recipe-sharing/api/addCredentials.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(new_user)
      });

      const raw = await response.text();

      let JS_response;
      try {
        JS_response = JSON.parse(raw);
      } catch (jsonError) {
        console.error("Invalid JSON:", raw);
        alert("Server error:\n" + raw);
        return;
      }


      if (JS_response.status === "success") {
        window.location.href = "/recipe-sharing/index.html"
      } else {
        alert("Error")
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong, please try again");
    }
  })

  async function checkDuplicate(emailId) {
    try {
      const verify_response = await fetch(
        `/recipe-sharing/api/checkDuplicateEmail.php?email_id=${encodeURIComponent(emailId)}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        }
      });

      const data = await verify_response.json();

      if (data.Status == "Duplicate") {
        alert("This email-ID has already been registered. Please try with another one");
        return true;
      }

      return false;
    } catch (error) {
      console.log("Error : " + error);
      return false;
    }
  }
}); // Close DOMContentLoaded