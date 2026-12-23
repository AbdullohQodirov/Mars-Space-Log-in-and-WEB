   const student = JSON.parse(localStorage.getItem("student"));

    if (!student) {
  
      location.replace("space.html");
    } else {
      for (const key of ["name", "surname", "coins", "group", "teacher"]) {
        document.getElementById(key).textContent = student[key];
      }
    }

    document.getElementById("logout").addEventListener("click", () => {
      localStorage.removeItem("student");
      location.replace("space.html");
    });