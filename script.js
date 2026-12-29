const stateData = [{"name": "Andhra Pradesh", "cities": ["Visakhapatnam", "Vijayawada", "Tirupati", "Guntur", "Kurnool"]}, {"name": "Arunachal Pradesh", "cities": ["Itanagar", "Tawang", "Pasighat", "Ziro", "Naharlagun"]}, {"name": "Assam", "cities": ["Guwahati", "Dibrugarh", "Silchar", "Jorhat", "Tezpur"]}, {"name": "Bihar", "cities": ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga"]}, {"name": "Chhattisgarh", "cities": ["Raipur", "Bilaspur", "Durg", "Korba", "Jagdalpur"]}, {"name": "Goa", "cities": ["Panaji", "Margao", "Vasco", "Mapusa", "Ponda"]}, {"name": "Gujarat", "cities": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar"]}, {"name": "Haryana", "cities": ["Gurugram", "Faridabad", "Panipat", "Karnal", "Hisar"]}, {"name": "Himachal Pradesh", "cities": ["Shimla", "Manali", "Dharamshala", "Solan", "Mandi"]}, {"name": "Jharkhand", "cities": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar"]}, {"name": "Karnataka", "cities": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"]}, {"name": "Kerala", "cities": ["Kochi", "Kozhikode", "Thrissur", "Kannur", "Kollam"]}, {"name": "Madhya Pradesh", "cities": ["Indore", "Bhopal", "Gwalior", "Jabalpur", "Ujjain"]}, {"name": "Maharashtra", "cities": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"]}, {"name": "Manipur", "cities": ["Imphal", "Thoubal", "Bishnupur", "Churachandpur", "Ukhrul"]}, {"name": "Meghalaya", "cities": ["Shillong", "Tura", "Jowai", "Nongpoh", "Williamnagar"]}, {"name": "Mizoram", "cities": ["Aizawl", "Lunglei", "Champhai", "Serchhip", "Kolasib"]}, {"name": "Nagaland", "cities": ["Kohima", "Dimapur", "Mokokchung", "Wokha", "Tuensang"]}, {"name": "Odisha", "cities": ["Bhubaneswar", "Cuttack", "Puri", "Rourkela", "Sambalpur"]}, {"name": "Punjab", "cities": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"]}, {"name": "Rajasthan", "cities": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer"]}, {"name": "Sikkim", "cities": ["Gangtok", "Namchi", "Gyalshing", "Mangan", "Rangpo"]}, {"name": "Tamil Nadu", "cities": ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem"]}, {"name": "Telangana", "cities": ["Hyderabad", "Warangal", "Karimnagar", "Khammam", "Nizamabad"]}, {"name": "Tripura", "cities": ["Agartala", "Udaipur", "Dharmanagar", "Kailashahar", "Belonia"]}, {"name": "Uttar Pradesh", "cities": ["Lucknow", "Kanpur", "Varanasi", "Agra", "Prayagraj"]}, {"name": "Uttarakhand", "cities": ["Dehradun", "Haridwar", "Rishikesh", "Haldwani", "Nainital"]}, {"name": "West Bengal", "cities": ["Kolkata", "Siliguri", "Durgapur", "Asansol", "Howrah"]}];

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }

  const marquee = document.getElementById("stateMarquee");
  const stateTitle = document.getElementById("selectedState");
  const cityList = document.getElementById("cityList");
  if (marquee && stateTitle && cityList) {
    const renderCities = (state) => {
      stateTitle.textContent = state.name;
      cityList.innerHTML = state.cities.map((city, i) => `<span class="city-chip"><small>0${i+1}</small>${city}</span>`).join("");
      marquee.querySelectorAll("button").forEach(btn => {
        const active = btn.dataset.state === state.name;
        btn.classList.toggle("selected", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    };
    // Duplicate the list for a continuous marquee; buttons remain individually selectable.
    const makeButtons = () => stateData.map(state =>
      `<button type="button" class="state-pill" data-state="${state.name}" aria-pressed="false">${state.name} <span>↗</span></button>`
    ).join("");
    marquee.innerHTML = `<div class="state-track">${makeButtons()}${makeButtons()}</div>`;
    marquee.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => {
      const chosen = stateData.find(s => s.name === btn.dataset.state);
      if (chosen) renderCities(chosen);
    }));
    renderCities(stateData[0]);
    marquee.addEventListener("mouseenter", () => marquee.classList.add("paused"));
    marquee.addEventListener("mouseleave", () => marquee.classList.remove("paused"));
  }

  const enquiryForm = document.getElementById("enquiryForm");
  if (enquiryForm) enquiryForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(enquiryForm);
    const message = [
      "Hi REELTO7, I would like to make a business enquiry.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Event: ${data.get("event")}`,
      `Details: ${data.get("message") || "Not provided"}`
    ].join("\\n");
    window.open(`https://wa.me/918328453901?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
});

  // Duplicate reel cards for a seamless continuous marquee and encourage muted autoplay.
  document.querySelectorAll(".reel-track").forEach(track => {
    if (!track.dataset.looped) {
      track.innerHTML += track.innerHTML;
      track.dataset.looped = "true";
    }
    track.querySelectorAll("video").forEach(video => {
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.play().catch(() => {});
    });
  });

  // Business category cards scroll to Packages and preselect the matching enquiry type.
  document.querySelectorAll(".service-card[data-category]").forEach(card => {
    card.addEventListener("click", () => {
      const select = document.querySelector('.enquiry-form select[name="event"]');
      if (select) {
        const option = [...select.options].find(o => o.text.trim() === card.dataset.category);
        if (option) select.value = option.value;
      }
    });
  });

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".services-track").forEach(track => {
    if (!track.dataset.looped) {
      track.innerHTML += track.innerHTML;
      track.dataset.looped = "true";
    }
  });
  document.querySelectorAll(".service-card[data-category]").forEach(card => {
    card.addEventListener("click", () => {
      const select = document.querySelector('.enquiry-form select[name="event"]');
      if (select) {
        const option = [...select.options].find(o => o.text.trim() === card.dataset.category);
        if (option) select.value = option.value;
      }
    });
  });
});
