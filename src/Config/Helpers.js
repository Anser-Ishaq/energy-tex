class Helpers {
  static toggleCSS() {
    const path = window.location.pathname;

    // Assuming you have class names 'main-theme' and 'dashboard-theme' for your CSS links
    const mainCSS = document.getElementsByClassName("main-theme");
    const dashboardCSS = document.getElementsByClassName("dashboard-theme");

    if (path.includes("/user") || path.includes("/admin")) {
      // Disable all main theme stylesheets
      for (let i = 0; i < mainCSS.length; i++) {
        mainCSS[i].setAttribute("disabled", "true");
      }
      // Enable all dashboard theme stylesheets
      for (let i = 0; i < dashboardCSS.length; i++) {
        dashboardCSS[i].removeAttribute("disabled");
      }
    } else {
      // Enable all main theme stylesheets
      for (let i = 0; i < mainCSS.length; i++) {
        mainCSS[i].removeAttribute("disabled");
      }
      // Disable all dashboard theme stylesheets
      for (let i = 0; i < dashboardCSS.length; i++) {
        dashboardCSS[i].setAttribute("disabled", "true");
      }
    }
  }

  static loadScript(scriptUrl) {
    return new Promise((resolve, reject) => {
      const scriptPath = `${scriptUrl}`;
      const script = document.createElement("script");
      script.src = scriptPath;
      script.async = true;

      script.onload = () => resolve(script);
      script.onerror = () =>
        reject(new Error(`Script load error: ${scriptPath}`));

      document.body.appendChild(script);
    });
  }
}

export default Helpers;
