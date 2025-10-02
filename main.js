// Scroll^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^Scroll
const sections = document.querySelectorAll("section");
const navbarlinkes = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {
  //backgeound of header
  const header = document.querySelector("header");
  if (window.scrollY > 5) {
    header.classList.add("scroll");
  } else {
    header.classList.remove("scroll");
  }
  // position y and change activity of navbar link
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionBottom = sectionTop + section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
      navbarlinkes.forEach((link) => link.classList.remove("active"));
      const id = section.getAttribute("id");
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (activeLink) {
        activeLink.classList.add("active");
      }
    }
  });
  // position y and change color of icon and steel
  const steel1 = this.document.getElementById("steel1");
  const steel2 = this.document.getElementById("steel2");
  const howdoesitworkSection = document.getElementById("howdoesitwork");
  const sideicon1 = this.document.getElementById("sideicon1");
  const sideiconimg1 = this.document.getElementById("sideiconimg1");
  const sideicon2 = this.document.getElementById("sideicon2");
  const sideiconimg2 = this.document.getElementById("sideiconimg2");
  const sideicon3 = this.document.getElementById("sideicon3");
  const sideiconimg3 = this.document.getElementById("sideiconimg3");
  const howdoesitworkSectionTop = howdoesitworkSection.offsetTop;
  const howdoesitworkSectionHeight = howdoesitworkSection.offsetHeight;
  if (window.scrollY >= howdoesitworkSectionTop - 100) {
    sideicon1.style.backgroundColor = " rgb(19, 84, 122)";
    sideiconimg1.style.backgroundColor = " rgb(19, 84, 122)";
    steel1.classList.add("scroll");
  } else {
    sideicon1.style.backgroundColor = " rgb(128, 208, 199)";
    sideiconimg1.style.backgroundColor = " rgb(128, 208, 199)";
    steel1.classList.remove("scroll");
  }
  if (
    window.scrollY >=
    howdoesitworkSectionTop + howdoesitworkSectionHeight / 4
  ) {
    sideicon2.style.backgroundColor = " rgb(19, 84, 122)";
    sideiconimg2.style.backgroundColor = " rgb(19, 84, 122)";
    steel2.classList.add("scroll");
  } else {
    sideicon2.style.backgroundColor = " rgb(128, 208, 199)";
    sideiconimg2.style.backgroundColor = " rgb(128, 208, 199)";
    steel2.classList.remove("scroll");
  }
  if (
    window.scrollY >=
    howdoesitworkSectionTop + howdoesitworkSectionHeight / 3
  ) {
    sideicon3.style.backgroundColor = " rgb(19, 84, 122)";
    sideiconimg3.style.backgroundColor = " rgb(19, 84, 122)";
  } else {
    sideicon3.style.backgroundColor = " rgb(128, 208, 199)";
    sideiconimg3.style.backgroundColor = " rgb(128, 208, 199)";
  }
});

// change src of image with mouse over out
const mousemoving = function (
  listeningElement,
  changingElement,
  overSource,
  outSource
) {
  listeningElement.addEventListener("mouseover", function () {
    changingElement.src = overSource;
  });
  listeningElement.addEventListener("mouseout", function () {
    changingElement.src = outSource;
  });
};
mousemoving(
  profile,
  profileimg,
  "assets/images/profile2.png",
  "assets/images/profile1.png"
);
mousemoving(
  bookmark,
  bookmark,
  "assets/images/bookmark2.png",
  "assets/images/bookmark1.png"
);

// side navbar open and close
const hamburger = document.getElementById("hamburger");
const navlinks = document.getElementById("nav-links");
const logoandnavbar = document.getElementById("logoandnavbar");
hamburger.addEventListener("click", () => {
  if (
    navlinks.style.display === "none" &&
    logoandnavbar.style.display === "flex"
  ) {
    navlinks.style.display = "block";
    logoandnavbar.style.display = "block";
  } else {
    navlinks.style.display = "none";
    logoandnavbar.style.display = "flex";
  }
});

// navbar return to its work
const handleResize = function () {
  if (window.outerWidth > 1013) {
    navlinks.style.display = "flex";
    logoandnavbar.style.display = "flex";
    hamburger.style.display = "none";
  } else {
    navlinks.style.display = "none";
    logoandnavbar.style.display = "flex";
    hamburger.style.display = "flex";
  }
};
window.addEventListener("resize", handleResize);

// active navbar link with click
navbarlinkes.forEach((link) => {
  link.addEventListener("click", (e) => {
    navbarlinkes.forEach((l) => l.classList.remove("active"));
    e.currentTarget.classList.add("active");
  });
});

// questions and answers
const questions = document.querySelectorAll(".question");
const answers = document.querySelectorAll(".answer");

questions.forEach((question) => {
  // عاوز لما أضغط عليه تانى يكون semi-active و الanswer ترجع display:none++++++++++
  question.addEventListener("click", (e) => {
    if (e.currentTarget.classList.contains("active")) {
      e.currentTarget.classList.remove("active");
      e.currentTarget.classList.add("semiactive");
      e.currentTarget.nextElementSibling.classList.remove("active");
    } else {
      questions.forEach((q) => {
        q.classList.remove("active");
        q.classList.remove("semiactive");
      });
      e.currentTarget.classList.add("active");
      answers.forEach((answer) => answer.classList.remove("active"));
      e.currentTarget.nextElementSibling.classList.add("active");
    }
  });
});

// function أعمل بيها أى topic
const makeTopic = function (Id, title, rate, rateColor, subtitle, imgSrc) {
  const el = document.getElementById(Id);
  el.innerHTML = `
          <div class="topic1">
            <div class="title">
              <h1>${title}</h1>
              <div class="rate" style="background-color:${rateColor} ;">${rate}</div>
            </div>
            <div class="subtitle">
                ${subtitle}
            </div>
            <div class="image">
              <img id="topic1image" src=${imgSrc} />
            </div>
          </div>
          `;
};
// design as home
makeTopic(
  "one",
  "Web Design",
  14,
  "deepskyblue",
  "Lorem ipsum, dolor sit amet consectetur adipisicing.",
  "assets/images/web-design.png"
);
makeTopic(
  "two",
  "Grafic",
  75,
  "deepskyblue",
  "Lorem ipsum, dolor sit amet consectetur adipisicing.",
  "assets/images/second.png"
);
makeTopic(
  "three",
  "Logo Design",
  100,
  "deepskyblue",
  "Lorem ipsum, dolor sit amet consectetur adipisicing.",
  "assets/images/web-design.png"
);

const btLinks = document.querySelectorAll(".bt-link");
btLinks.forEach((btl) =>
  btl.addEventListener("click", (e) => {
    // bt-link activity
    btLinks.forEach((link) => link.classList.remove("active"));
    btl.classList.add("active");
    // name of bt-link
    const idForDevisionOfTopics = btl.getAttribute("name");
    //change division innerhtml
    const division = document.getElementById("division");
    if (idForDevisionOfTopics === "design") {
      division.innerHTML = `
          <div class="first" id="one"></div>
          <div class="second" id="two"></div>
          <div class="third" id="three"></div>
        `;
      // Design
      requestAnimationFrame(() => {
        makeTopic(
          "one",
          "Web Design",
          14,
          "deepskyblue",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/web-design.png"
        );
        makeTopic(
          "two",
          "Grafic",
          75,
          "deepskyblue",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/second.png"
        );
        makeTopic(
          "three",
          "Logo Design",
          100,
          "deepskyblue",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/web-design.png"
        );
      });
    } else if (idForDevisionOfTopics === "marketing") {
      division.innerHTML = `
          <div class="first" id="four"></div>
          <div class="second" id="five"></div>
          <div class="third" id="six"></div>
        `;
      // Marketing
      requestAnimationFrame(() => {
        makeTopic(
          "four",
          "Advertising",
          30,
          "rgb(245, 0, 87)",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/four.png"
        );
        makeTopic(
          "five",
          "Video Content",
          65,
          "rgb(245, 0, 87)",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/five.png"
        );
        makeTopic(
          "six",
          "Viral Tweet",
          50,
          "rgb(245, 0, 87)",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/sex.png"
        );
      });
    } else if (idForDevisionOfTopics === "finance") {
      division.innerHTML = `
          <div class="first" id="seven"></div>
          <div class="topic2">
            <div class="title">
              <h1>Finance</h1>
              <div class="rate">25</div>
            </div>
            <div class="subtitle">
              Topic Listing Template includes homepage, listing page, detail
              page, and contact page. You can feel free to edit and adapt for
              your CMS requirements.
            </div>
            <button class="learnbtn">Learn More</button>
            <footer>
              <div>
                <div class="share">
                  <p>Share:</p>
                  <button class="social">
                    <img src="assets/images/twitter.png" />
                  </button>
                  <button class="social">
                    <img src="assets/images/facebook.png" />
                  </button>
                  <button class="social">
                    <img src="assets/images/pinterest-logo.png" />
                  </button>
                </div>
              </div>
              <button class="bookmark">
                <img id="bookmark2" src="assets/images/bookmark1.png" />
              </button>
            </footer>
          </div>
        `;
      requestAnimationFrame(() => {
        mousemoving(
          bookmark2,
          bookmark2,
          "assets/images/bookmark2.png",
          "assets/images/bookmark1.png"
        );
        makeTopic(
          "seven",
          "Investment",
          30,
          "rgb(83, 109, 254)",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/seven.png"
        );
      });
    } else if (idForDevisionOfTopics === "music") {
      division.innerHTML = `
          <div class="first" id="nine"></div>
          <div class="second" id="ten"></div>
          <div class="third" id="eleven"></div>
        `;
      requestAnimationFrame(() => {
        makeTopic(
          "nine",
          "Composing Song",
          45,
          "rgb(249, 168, 38)",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/nine.png"
        );
        makeTopic(
          "ten",
          "Online Music",
          45,
          "rgb(249, 168, 38)",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/ten.png"
        );
        makeTopic(
          "eleven",
          "Podcast",
          20,
          "rgb(249, 168, 38)",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/eleven.png"
        );
      });
    } else if (idForDevisionOfTopics === "education") {
      division.innerHTML = `
          <div class="first" id="twelve"></div>
          <div class="second" id="thirteen"></div>
        `;
      requestAnimationFrame(() => {
        makeTopic(
          "twelve",
          "Graduation",
          45,
          "rgb(128, 208, 199)",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/Graduation.png"
        );
        makeTopic(
          "thirteen",
          "Educator",
          45,
          "rgb(128, 208, 199)",
          "Lorem ipsum, dolor sit amet consectetur adipisicing.",
          "assets/images/Educator.png"
        );
      });
    }
  })
);

// Marketing
