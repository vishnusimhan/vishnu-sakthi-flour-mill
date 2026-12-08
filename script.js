(function () {
  var PHONE = "919443056122", EMAIL = "arunprasath76@hotmail.com";
  var $ = function (id) { return document.getElementById(id); };
  var P = [
    ["Cumin Appalam Papad", "Thin, crisp papad flavoured with whole cumin.", "#F3E3BC", "p-cumin", "cumin-appalam-papad"],
    ["Urad Appalam Papad", "The classic urad dal appalam, a staple for any meal.", "#E4DDD2", "p-urad", "urad-appalam-papad"],
    ["Black Pepper Moong Appalam Papad", "Moong dal papad with a peppery bite.", "#F4E7A8", "p-bpmoong", "black-pepper-moong-appalam-papad"],
    ["Black Pepper Appalam Papad", "Appalam made with black pepper for a gentle heat.", "#ECDDBE", "p-pepper", "black-pepper-appalam-papad"],
    ["Moong Appalam Papad", "Light and crisp, made with moong dal.", "#EBEBB6", "p-moong", "moong-appalam-papad"],
    ["Rice Appalam Papad", "Mild rice papad that puffs up white and airy.", "#F6F1E6", "p-rice", "rice-appalam-papad"],
    ["Red Chili Masala Papad", "Spiced with red chili for the ones who like it hot.", "#F2C4B8", "p-red", "red-chili-masala-papad"],
    ["Green Chili Masala Papad", "Fresh green chili masala with a sharp, bright heat.", "#CFE0B4", "p-green", "green-chili-masala-papad"],
    ["Vadagam Fryums", "Dried fryums that fry up crunchy in seconds.", "#EFDDB4", "vadagam", "vadagam-fryums"]
  ];
  var pack = [];

  // Menu, year
  var menuBtn = $("menuBtn"), nav = $("nav");
  menuBtn.onclick = function () { menuBtn.setAttribute("aria-expanded", String(nav.classList.toggle("open"))); };
  nav.onclick = function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } };
  $("year").textContent = new Date().getFullYear();

  // Product cards
  $("grid").innerHTML = P.map(function (p, i) {
    return '<article class="item" style="--tint:' + p[2] + '"><div class="tile"><div class="' + (p[3] === "vadagam" ? "vadagam" : "papad " + p[3]) + '"></div><img src="images/' + p[4] + '.jpg" alt="' + p[0] + '" loading="lazy" onerror="this.remove()"></div><h3>' + p[0] + '</h3><p>' + p[1] + '</p><button type="button" class="add" data-i="' + i + '" aria-pressed="false">Add to sample pack</button></article>';
  }).join("");

  // Rotating hero papads
  var order = [0, 6, 7, 5, 3, 4], slides = $("slides"), cur = 0;
  slides.innerHTML = order.map(function (i) { return '<div class="slide papad ' + P[i][3] + '"><img src="images/cutout-' + P[i][4] + '.png" alt="" onload="this.parentNode.classList.add(\'real\')" onerror="this.remove()"></div>'; }).join("");
  var els = slides.children;
  function show(n) {
    cur = n % order.length;
    for (var k = 0; k < els.length; k++) els[k].classList.toggle("on", k === cur);
    $("slideName").textContent = P[order[cur]][0];
  }
  show(0);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(function () { show(cur + 1); }, 2800);

  // Sample pack
  function renderPack() {
    $("packCount").textContent = "Sample pack: " + pack.length + " selected";
    $("chips").innerHTML = pack.length ? pack.map(function (i) {
      return '<button type="button" class="chip" data-r="' + i + '">' + P[i][0] + ' &times;</button>';
    }).join("") : '<span class="empty">Nothing added yet. Pick varieties in the products section.</span>';
    var btns = document.querySelectorAll(".add");
    for (var k = 0; k < btns.length; k++) {
      var on = pack.indexOf(+btns[k].dataset.i) > -1;
      btns[k].classList.toggle("on", on);
      btns[k].setAttribute("aria-pressed", String(on));
      btns[k].textContent = on ? "Added to sample pack" : "Add to sample pack";
    }
  }
  function toggle(i) {
    var at = pack.indexOf(i);
    if (at > -1) pack.splice(at, 1); else pack.push(i);
    if (pack.length && $("kind").value === "General enquiry") $("kind").value = "Sample pack";
    renderPack();
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest(".add"), r = e.target.closest(".chip"), q = e.target.closest("[data-enquiry]");
    if (a) toggle(+a.dataset.i);
    if (r) toggle(+r.dataset.r);
    if (q) $("kind").value = q.dataset.enquiry;
  });
  renderPack();

  // Back to top
  var top = $("toTop");
  window.addEventListener("scroll", function () { top.hidden = window.scrollY < 700; }, { passive: true });
  top.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); };

  // Enquiry form
  var err = $("formError");
  function build() {
    var name = $("name").value.trim(), msg = $("message").value.trim();
    if (!name || !msg) {
      err.textContent = "Please add your name and a short message.";
      err.hidden = false;
      (name ? $("message") : $("name")).focus();
      return null;
    }
    err.hidden = true;
    var L = ["Hello Vishnu Sakthi Flour Mill,", "", "My name is " + name + ".", "I am a: " + $("who").value, "Enquiry type: " + $("kind").value];
    if ($("place").value.trim()) L.push("Delivery place: " + $("place").value.trim());
    if (pack.length) L.push("Sample pack: " + pack.map(function (i) { return P[i][0]; }).join(", "));
    L.push("", msg);
    if ($("phone").value.trim()) L.push("", "My phone number: " + $("phone").value.trim());
    return L.join("\n");
  }
  $("sendWhatsapp").onclick = function () {
    var t = build(); if (t) window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(t), "_blank", "noopener");
  };
  $("sendEmail").onclick = function () {
    var t = build(); if (t) window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent($("kind").value) + "&body=" + encodeURIComponent(t);
  };
})();
