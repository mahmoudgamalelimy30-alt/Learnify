window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  if (window.scrollY > 5) {
    header.classList.add("scroll");
  } else {
    header.classList.remove("scroll");
  }
});

// const bookmark = document.getElementById("bookmark");
// const profileimg = document.getElementById("profileimg");
// profile.addEventListener("mouseover", function () {
//   profileimg.src = "assets/images/profile2.png";
// });
// profile.addEventListener("mouseout", function () {
//   profileimg.src = "assets/images/profile1.png";
// });
// bookmark.addEventListener("mouseover", function () {
//   bookmark.src = "assets/images/bookmark2.png";
// });
// bookmark.addEventListener("mouseout", function () {
//   bookmark.src = "assets/images/bookmark1.png";
// });

// هعمل function تجمع الأتنين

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

// عاوز أعمل لما حج م الشاشة يزيد ال header يرجع لطبيعته
// عاوز اعمل ال header grid
const handleResize = function () {
  if (window.outerWidth > 1013) {
    navlinks.style.display = "flex";
    logoandnavbar.style.display = "flex";
    hamburger.style.display = "none"
  } else {
    navlinks.style.display = "none";
    logoandnavbar.style.display = "flex";
    hamburger.style.display = "flex";
  }
};


window.addEventListener("resize", handleResize);
