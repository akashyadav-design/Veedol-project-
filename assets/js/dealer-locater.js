document.addEventListener("DOMContentLoaded", function () {
    var citiesByState = {
        "maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik"],
        "delhi": ["New Delhi", "Dwarka", "Rohini"],
        "karnataka": ["Bengaluru", "Mysuru", "Mangaluru"],
        "tamil-nadu": ["Chennai", "Coimbatore", "Madurai"],
        "west-bengal": ["Kolkata", "Howrah", "Siliguri"]
    };

    var stateSelect = document.getElementById("dealerStateSelect");
    var citySelect = document.getElementById("dealerCitySelect");
    var form = document.getElementById("dealerSearchForm");

    if (stateSelect && citySelect) {
        stateSelect.addEventListener("change", function () {
            var cities = citiesByState[stateSelect.value] || [];
            citySelect.innerHTML = '<option value="">Select City</option>' + cities.map(function (c) {
                return '<option value="' + c.toLowerCase().replace(/\s+/g, "-") + '">' + c + "</option>";
            }).join("");
        });
    }

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
        });
    }
});
