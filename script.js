// Sample data - this simulates your backend
const allCompanies = [
    { "name": "Accenture", "icon": "https://logo.clearbit.com/accenture.com" },
    { "name": "Airbnb", "icon": "https://logo.clearbit.com/airbnb.com" },
    { "name": "AMD", "icon": "https://logo.clearbit.com/amd.com" },
    { "name": "Amazon", "icon": "https://logo.clearbit.com/amazon.com" },
    { "name": "Apple", "icon": "https://logo.clearbit.com/apple.com" },
    { "name": "ASUS", "icon": "https://logo.clearbit.com/asus.com" },
    { "name": "BYJU'S", "icon": "https://logo.clearbit.com/byjus.com" },
    { "name": "Capgemini", "icon": "https://logo.clearbit.com/capgemini.com" },
    { "name": "Cognizant", "icon": "https://logo.clearbit.com/cognizant.com" },
    { "name": "Coinbase", "icon": "https://logo.clearbit.com/coinbase.com" },
    { "name": "Dell", "icon": "https://logo.clearbit.com/dell.com" },
    { "name": "EA Games", "icon": "https://logo.clearbit.com/ea.com" },
    { "name": "Epic Games", "icon": "https://logo.clearbit.com/epicgames.com" },
    { "name": "GitHub", "icon": "https://logo.clearbit.com/github.com" },
    { "name": "GitLab", "icon": "https://logo.clearbit.com/gitlab.com" },
    { "name": "HP", "icon": "https://logo.clearbit.com/hp.com" },
    { "name": "Infosys", "icon": "https://logo.clearbit.com/infosys.com" },
    { "name": "Intel", "icon": "https://logo.clearbit.com/intel.com" },
    { "name": "Lenovo", "icon": "https://logo.clearbit.com/lenovo.com" },
    { "name": "LinkedIn", "icon": "https://logo.clearbit.com/linkedin.com" },
    { "name": "Mastercard", "icon": "https://logo.clearbit.com/mastercard.com" },
    { "name": "Meta", "icon": "https://logo.clearbit.com/meta.com" },
    { "name": "Microsoft", "icon": "https://logo.clearbit.com/microsoft.com" },
    { "name": "Netflix", "icon": "https://logo.clearbit.com/netflix.com" },
    { "name": "NVIDIA", "icon": "https://logo.clearbit.com/nvidia.com" },
    { "name": "Ola", "icon": "https://logo.clearbit.com/olacabs.com" },
    { "name": "Oracle", "icon": "https://logo.clearbit.com/oracle.com" },
    { "name": "PayPal", "icon": "https://logo.clearbit.com/paypal.com" },
    { "name": "Paytm", "icon": "https://logo.clearbit.com/paytm.com" },
    { "name": "Pinterest", "icon": "https://logo.clearbit.com/pinterest.com" },
    { "name": "Rockstar Games", "icon": "https://logo.clearbit.com/rockstargames.com" },
    { "name": "Salesforce", "icon": "https://logo.clearbit.com/salesforce.com" },
    { "name": "Samsung", "icon": "https://logo.clearbit.com/samsung.com" },
    { "name": "Slack", "icon": "https://logo.clearbit.com/slack.com" },
    { "name": "Stripe", "icon": "https://logo.clearbit.com/stripe.com" },
    { "name": "Swiggy", "icon": "https://logo.clearbit.com/swiggy.com" },
    { "name": "TCS", "icon": "https://logo.clearbit.com/tcs.com" },
    { "name": "Tesla", "icon": "https://logo.clearbit.com/tesla.com" },
    { "name": "Twitter (X)", "icon": "https://logo.clearbit.com/twitter.com" },
    { "name": "Ubisoft", "icon": "https://logo.clearbit.com/ubisoft.com" },
    { "name": "Uber", "icon": "https://logo.clearbit.com/uber.com" },
    { "name": "Unity", "icon": "https://logo.clearbit.com/unity.com" },
    { "name": "Wipro", "icon": "https://logo.clearbit.com/wipro.com" },
    { "name": "Zomato", "icon": "https://logo.clearbit.com/zomato.com" },
    { "name": "Zoom", "icon": "https://logo.clearbit.com/zoom.us" }

];

const addButton = document.getElementById("addButton");
const menu = document.getElementById("menu");
const searchInput = document.getElementById("searchInput");
const menuList = document.getElementById("companyMenuList");
const companyList = document.getElementById("companyList");

let selectedCompanies = [];

// Show menu on add button click
addButton.addEventListener("click", () => {
    menu.classList.remove("hidden");
    renderMenu("");
});

// Filter as user types
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    renderMenu(query);
});

// Render menu items
function renderMenu(query) {
    menuList.innerHTML = "";
    const filtered = allCompanies.filter(
        c => c.name.toLowerCase().includes(query)
    );
    filtered.forEach(company => {
        const li = document.createElement("li");
        li.textContent = company.name;
        li.addEventListener("dblclick", () => addCompany(company));
        menuList.appendChild(li);
    });
}

// Add company to the list
function addCompany(company) {
    if (selectedCompanies.length >= 20) return;

    // Prevent duplicates
    if (selectedCompanies.some(c => c.name === company.name)) return;

    selectedCompanies.push(company);
    updateCompanyList();

    // Close the menu and clear search
    menu.classList.add("hidden");
    searchInput.value = "";
    renderMenu("");
}

// Update the blue card with selected companies
function updateCompanyList() {
    companyList.innerHTML = "";

    selectedCompanies.forEach((company, index) => {
        const div = document.createElement("div");
        div.classList.add("company-item");

        const img = document.createElement("img");
        img.src = company.icon;
        img.alt = company.name;

        const name = document.createElement("span");
        name.textContent = company.name;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "×";
        removeBtn.addEventListener("click", () => {
            selectedCompanies.splice(index, 1);
            updateCompanyList();
        });

        div.appendChild(img);
        div.appendChild(name);
        div.appendChild(removeBtn);
        companyList.appendChild(div);
    });

    // Enable/disable the add button
    addButton.disabled = selectedCompanies.length >= 20;
}