
// ACTIVE CATEGORY
let activeFilter = 'all';

// FILTER ENVIRONMENTAL TOPICS
function applyFilters() {

    const query = document
        .getElementById('topicSearch')
        .value
        .toLowerCase()
        .trim();

    const area = document.getElementById('areaSelect').value;

    let shown = 0;

    // GET ALL TOPIC CARDS
    document.querySelectorAll('.topic-card').forEach(card => {

        const category = card.dataset.category;

        // CHECK CATEGORY
        const matchesCategory =
            activeFilter === 'all' ||
            category === activeFilter;

        // CHECK STUDY AREA
        const matchesArea =
            area === 'all' ||
            category === area;

        // CHECK SEARCH TEXT
        const matchesText =
            card.dataset.title.toLowerCase().includes(query) ||
            card.innerText.toLowerCase().includes(query);

        // SHOW OR HIDE CARD
        card.style.display =
            matchesCategory && matchesArea && matchesText
                ? 'block'
                : 'none';

        if (card.style.display !== 'none') {
            shown++;
        }

    });

    // DISPLAY MESSAGE IF NO RESULTS
    let empty = document.querySelector('.empty');

    if (!shown && !empty) {

        empty = document.createElement('div');

        empty.className = 'empty';

        empty.textContent =
            'No topics found. Try another search.';

        document
            .getElementById('topicCards')
            .appendChild(empty);

    }

    // REMOVE MESSAGE WHEN RESULTS ARE AVAILABLE
    if (shown && empty) {
        empty.remove();
    }

}

// EXPLORE BUTTON
function filterTopics() {

    applyFilters();

    document
        .getElementById('topics')
        .scrollIntoView({
            behavior: 'smooth'
        });

}

// CATEGORY BUTTONS
function chooseCategory(button) {

    // REMOVE ACTIVE CLASS FROM ALL BUTTONS
    document.querySelectorAll('.category').forEach(b => {
        b.classList.remove('active');
    });

    // ADD ACTIVE CLASS TO SELECTED BUTTON
    button.classList.add('active');

    // UPDATE ACTIVE FILTER
    activeFilter = button.dataset.filter;

    // APPLY FILTER
    applyFilters();

}

// SEARCH INPUT
document
    .getElementById('topicSearch')
    .addEventListener('input', applyFilters);

// STUDY AREA SELECT
document
    .getElementById('areaSelect')
    .addEventListener('change', applyFilters);


// OPEN ENVIRONMENTAL TOPIC
function openTopic(card) {

    const title = card.dataset.title;

    const image = card.querySelector('img').src;

    const modal = document.getElementById('topicModal');

    const modalImage = document.getElementById('modalImage');

    const modalTitle = document.getElementById('modalTitle');

    const modalDescription =
        document.getElementById('modalDescription');

    // SET IMAGE AND TITLE
    modalImage.src = image;
    modalImage.alt = title;
    modalTitle.textContent = title;

    // ENVIRONMENTAL TOPIC INFORMATION
    const topics = {

        "Climate Change": `
            <p>
                Climate change refers to long-term changes in
                Earth's temperature and weather patterns.
                It is mainly caused by human activities such
                as burning fossil fuels and cutting down trees.
            </p>

            <h3>Causes of Climate Change</h3>
            <ul>
                <li>Burning coal, oil, and natural gas.</li>
                <li>Deforestation and destruction of forests.</li>
                <li>Pollution from factories and vehicles.</li>
                <li>Increasing greenhouse gas emissions.</li>
            </ul>

            <h3>Effects on the Environment</h3>
            <ul>
                <li>Rising global temperatures.</li>
                <li>Melting glaciers and rising sea levels.</li>
                <li>Stronger heat waves and extreme weather.</li>
                <li>Damage to natural habitats.</li>
            </ul>

            <h3>How Can We Help?</h3>
            <ul>
                <li>Save electricity and use less energy.</li>
                <li>Plant and protect trees.</li>
                <li>Use public transportation when possible.</li>
                <li>Reduce waste and recycle materials.</li>
            </ul>
        `,

        "Ocean Conservation": `
            <p>
                Ocean conservation is the protection of oceans
                and marine life. Oceans are important because
                they provide food, support marine ecosystems,
                and help regulate Earth's climate.
            </p>

            <h3>Major Threats to Oceans</h3>
            <ul>
                <li>Plastic pollution and marine litter.</li>
                <li>Overfishing and illegal fishing.</li>
                <li>Oil spills and chemical pollution.</li>
                <li>Coral reef destruction.</li>
            </ul>

            <h3>Why Is Ocean Conservation Important?</h3>
            <ul>
                <li>Protects fish and other marine animals.</li>
                <li>Maintains healthy marine ecosystems.</li>
                <li>Supports fishing and coastal communities.</li>
                <li>Helps maintain the balance of nature.</li>
            </ul>

            <h3>How Can We Help?</h3>
            <ul>
                <li>Avoid single-use plastics.</li>
                <li>Dispose of garbage properly.</li>
                <li>Participate in coastal cleanups.</li>
                <li>Support marine protected areas.</li>
            </ul>
        `,

        "Biodiversity": `
            <p>
                Biodiversity refers to the variety of living
                things found on Earth, including plants,
                animals, fungi, and microorganisms.
                It helps maintain balanced and healthy
                ecosystems.
            </p>

            <h3>Threats to Biodiversity</h3>
            <ul>
                <li>Habitat destruction and deforestation.</li>
                <li>Climate change.</li>
                <li>Pollution and waste.</li>
                <li>Illegal hunting and wildlife trade.</li>
            </ul>

            <h3>Why Is Biodiversity Important?</h3>
            <ul>
                <li>Provides food and natural resources.</li>
                <li>Supports healthy ecosystems.</li>
                <li>Helps plants and animals survive.</li>
                <li>Maintains the balance of nature.</li>
            </ul>

            <h3>How Can We Help?</h3>
            <ul>
                <li>Protect wildlife and their habitats.</li>
                <li>Plant native trees and plants.</li>
                <li>Avoid buying products made from endangered species.</li>
                <li>Support conservation programs.</li>
            </ul>
        `,

        "Forest Protection": `
            <p>
                Forest protection means taking care of forests
                and preventing activities that destroy them.
                Forests provide homes for wildlife, clean air,
                and important natural resources.
            </p>

            <h3>Major Threats to Forests</h3>
            <ul>
                <li>Illegal logging and deforestation.</li>
                <li>Forest fires.</li>
                <li>Land conversion for agriculture.</li>
                <li>Mining and human activities.</li>
            </ul>

            <h3>Why Are Forests Important?</h3>
            <ul>
                <li>Absorb carbon dioxide from the atmosphere.</li>
                <li>Provide habitats for wildlife.</li>
                <li>Help prevent soil erosion.</li>
                <li>Protect water sources and biodiversity.</li>
            </ul>

            <h3>How Can We Help?</h3>
            <ul>
                <li>Plant trees and protect existing forests.</li>
                <li>Reduce paper waste.</li>
                <li>Report illegal logging activities.</li>
                <li>Support forest conservation programs.</li>
            </ul>
        `

    };

    // DISPLAY INFORMATION
    modalDescription.innerHTML = topics[title] || `
        <p>Information about this topic is not available yet.</p>
    `;

    // SHOW POPUP
    modal.classList.add('show');

    // PREVENT BACKGROUND SCROLLING
    document.body.style.overflow = 'hidden';

}


// CLOSE ENVIRONMENTAL TOPIC
function closeTopic() {

    const modal = document.getElementById('topicModal');

    modal.classList.remove('show');

    document.body.style.overflow = '';

}


// CLOSE WHEN CLICKING OUTSIDE THE POPUP
document.getElementById('topicModal')
    .addEventListener('click', function(event) {

        if (event.target === this) {
            closeTopic();
        }

    });


// CLOSE USING ESCAPE KEY
document.addEventListener('keydown', function(event) {

    if (event.key === 'Escape') {
        closeTopic();
    }

});


// ENVIRONMENTAL ARTICLES INFORMATION

const articles = {

    biodiversity: `
        <p class="article-intro">
            Biodiversity refers to the variety of life on Earth,
            including plants, animals, and microorganisms.
            Every living thing has an important role in maintaining
            a healthy and balanced environment.
        </p>

        <h3>Why Does Biodiversity Matter?</h3>

        <p>
            Biodiversity provides many things that humans and
            other living organisms need to survive. It gives us
            food, clean water, medicine, and natural resources.
            It also helps keep ecosystems healthy.
        </p>

        <h3>Threats to Biodiversity</h3>

        <ul>
            <li>Deforestation and habitat destruction.</li>
            <li>Climate change and global warming.</li>
            <li>Pollution of land, water, and air.</li>
            <li>Illegal hunting and wildlife trading.</li>
            <li>Destruction of natural ecosystems.</li>
        </ul>

        <h3>How Can We Protect Biodiversity?</h3>

        <ul>
            <li>Plant trees and protect natural habitats.</li>
            <li>Avoid harming wild animals.</li>
            <li>Reduce pollution and waste.</li>
            <li>Support wildlife conservation programs.</li>
            <li>Keep rivers, forests, and oceans clean.</li>
        </ul>

        <div class="article-note">
            <p>
                <b>Remember:</b> Every plant and animal is part
                of our ecosystem. Protecting biodiversity means
                protecting life on Earth.
            </p>
        </div>
    `,

    sustainability: `
        <p class="article-intro">
            Sustainable living means making choices that help
            protect the environment and conserve natural resources
            for future generations.
        </p>

        <h3>1. Reduce, Reuse, and Recycle</h3>

        <p>
            Avoid unnecessary waste. Reuse materials whenever
            possible and separate recyclable items properly.
        </p>

        <h3>2. Save Water</h3>

        <p>
            Turn off faucets when not in use, repair water leaks,
            and avoid wasting clean water.
        </p>

        <h3>3. Save Electricity</h3>

        <p>
            Turn off lights and appliances when they are not
            needed. Use energy-efficient appliances when possible.
        </p>

        <h3>4. Avoid Single-Use Plastics</h3>

        <p>
            Bring reusable bags, water bottles, and food containers
            instead of using disposable plastics.
        </p>

        <h3>5. Plant and Protect Trees</h3>

        <p>
            Trees provide oxygen, absorb carbon dioxide, and
            give shelter to many animals. Help protect existing
            forests and plant suitable native trees.
        </p>

        <h3>6. Choose Environment-Friendly Transportation</h3>

        <p>
            Walk, ride a bicycle, or use public transportation
            when possible to reduce pollution.
        </p>

        <div class="article-note">
            <p>
                <b>Remember:</b> You do not need to make big
                changes immediately. Start with small habits
                and practice them every day.
            </p>
        </div>
    `

};


// OPEN AN ENVIRONMENTAL ARTICLE

function openStory(card) {

    const articleType = card.dataset.article;

    const title = card.dataset.title;

    const image = card.querySelector('img').src;

    const modal = document.getElementById('topicModal');

    // SET ARTICLE IMAGE
    document.getElementById('modalImage').src = image;

    // SET ARTICLE TITLE
    document.getElementById('modalTitle').textContent = title;

    // DISPLAY ARTICLE INFORMATION
    document.getElementById('modalDescription').innerHTML =
        articles[articleType];

    // SHOW MODAL
    modal.classList.add('show');

    document.body.style.overflow = 'hidden';

}


// OPEN ALL LATEST ARTICLES

function openAllArticles() {

    const modal = document.getElementById('topicModal');

    const firstImage = document.querySelector(
        '[data-article="biodiversity"] img'
    ).src;

    document.getElementById('modalImage').src = firstImage;

    document.getElementById('modalTitle').textContent =
        'Environmental Stories & Insights';

    document.getElementById('modalDescription').innerHTML = `

        <p class="article-intro">
            Explore our latest environmental articles and
            discover simple ways to understand and protect
            our planet.
        </p>

        <h3>1. Why Biodiversity Matters</h3>

        ${articles.biodiversity}

        <hr>

        <h3>2. Simple Ways to Live Sustainably</h3>

        ${articles.sustainability}

    `;

    modal.classList.add('show');

    document.body.style.overflow = 'hidden';

}


// OPEN ENVIRONMENTAL ACTION GUIDE

function openActionGuide() {

    const modal = document.getElementById('topicModal');

    const bannerImage = document.querySelector(
        '.banner img'
    ).src;

    document.getElementById('modalImage').src = bannerImage;

    document.getElementById('modalTitle').textContent =
        'Be Part of the Change We Need';

    document.getElementById('modalDescription').innerHTML = `

        <p class="article-intro">
            Protecting our environment starts with simple
            actions. Everyone can contribute to creating
            a cleaner and healthier planet.
        </p>

        <h3>🌳 Protect Our Forests</h3>

        <ul>
            <li>Plant trees in suitable areas.</li>
            <li>Avoid wasting paper.</li>
            <li>Help prevent illegal logging.</li>
        </ul>

        <h3>♻️ Reduce Waste</h3>

        <ul>
            <li>Practice reducing, reusing, and recycling.</li>
            <li>Avoid disposable plastics.</li>
            <li>Dispose of garbage properly.</li>
        </ul>

        <h3>💧 Save Water</h3>

        <ul>
            <li>Turn off faucets when not in use.</li>
            <li>Prevent water pollution.</li>
            <li>Keep rivers and waterways clean.</li>
        </ul>

        <h3>⚡ Save Energy</h3>

        <ul>
            <li>Turn off unused lights.</li>
            <li>Unplug unused appliances.</li>
            <li>Use natural light whenever possible.</li>
        </ul>

        <h3>🐾 Protect Wildlife</h3>

        <ul>
            <li>Respect animals in their natural habitats.</li>
            <li>Never participate in illegal wildlife trading.</li>
            <li>Support wildlife protection programs.</li>
        </ul>

        <div class="article-note">
            <p>
                <b>Our Mission:</b> Small actions from many
                people can create a big positive impact.
                Start today and encourage others to do the same!
            </p>
        </div>

    `;

    modal.classList.add('show');

    document.body.style.overflow = 'hidden';

}
