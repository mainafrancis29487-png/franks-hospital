document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section, .hero");
    const headings = document.querySelectorAll("h1, h2, h3");
    const subtitle = document.querySelector(".subtitle");
  
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.15 }
    );
  
    sections.forEach((section) => {
      section.classList.add("reveal");
      revealObserver.observe(section);
    });
  
    headings.forEach((heading) => {
      heading.classList.add("fade-up");
    });
  
    if (subtitle) {
      const text = subtitle.textContent;
      subtitle.textContent = "";
      let i = 0;
  
      const typeWriter = () => {
        if (i < text.length) {
          subtitle.textContent += text.charAt(i);
          i++;
          setTimeout(typeWriter, 25);
        }
      };
  
      typeWriter();
    }
  
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  });