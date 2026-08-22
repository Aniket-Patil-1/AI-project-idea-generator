// ==========================================
// AI PROJECT IDEA AGENT
// Frontend → n8n → AI → Frontend
// ==========================================


// ==========================================
// N8N WEBHOOK
// ==========================================

const N8N_WEBHOOK_URL =
    "https://aniket213.app.n8n.cloud/webhook-test/project-ideas";


// ==========================================
// HTML ELEMENTS
// ==========================================

const generateBtn =
    document.getElementById("generateBtn");

const skillsInput =
    document.getElementById("skills");

const interestsInput =
    document.getElementById("interests");

const experienceInput =
    document.getElementById("experience");

const technologiesInput =
    document.getElementById("technologies");

const categoryInput =
    document.getElementById("category");

const numberOfIdeasInput =
    document.getElementById("numberOfIdeas");

const resultsSection =
    document.getElementById("results");


// ==========================================
// GENERATE BUTTON
// ==========================================

generateBtn.addEventListener(
    "click",
    generateProjectIdeas
);


// ==========================================
// MAIN FUNCTION
// ==========================================

async function generateProjectIdeas() {

    // --------------------------------------
    // GET INPUT
    // --------------------------------------

    const skills =
        skillsInput.value.trim();

    const interests =
        interestsInput.value.trim();

    const experience =
        experienceInput.value;

    const technologies =
        technologiesInput.value.trim();

    const category =
        categoryInput.value;

    const numberOfIdeas =
        Number(numberOfIdeasInput.value);


    // --------------------------------------
    // VALIDATION
    // --------------------------------------

    if (!skills) {

        showError("Please enter your skills.");

        skillsInput.focus();

        return;
    }

    if (!interests) {

        showError("Please enter your interests.");

        interestsInput.focus();

        return;
    }

    if (!experience) {

        showError("Please select your experience level.");

        experienceInput.focus();

        return;
    }


    // --------------------------------------
    // CONVERT INPUT TO ARRAYS
    // --------------------------------------

    const skillsArray =
        skills
            .split(",")
            .map(item => item.trim())
            .filter(Boolean);

    const interestsArray =
        interests
            .split(",")
            .map(item => item.trim())
            .filter(Boolean);

    const technologiesArray =
        technologies
            .split(",")
            .map(item => item.trim())
            .filter(Boolean);


    // --------------------------------------
    // REQUEST DATA
    // --------------------------------------

    const projectData = {

        skills: skillsArray,

        interests: interestsArray,

        experience: experience,

        technologies: technologiesArray,

        category: category,

        numberOfIdeas: numberOfIdeas

    };


    // --------------------------------------
    // LOADING
    // --------------------------------------

    generateBtn.disabled = true;

    generateBtn.innerHTML = `
        ✨ Generating Ideas
        <span class="loading-dots">
            <span></span>
            <span></span>
            <span></span>
        </span>
    `;


    showLoading();


    try {

        // ----------------------------------
        // SEND REQUEST TO N8N
        // ----------------------------------

        console.log(
            "Sending data to n8n:",
            projectData
        );


        const response =
            await fetch(
                N8N_WEBHOOK_URL,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            projectData
                        )
                }
            );


        // ----------------------------------
        // HTTP ERROR
        // ----------------------------------

        if (!response.ok) {

            throw new Error(
                `n8n returned HTTP ${response.status}`
            );

        }


        // ----------------------------------
        // READ RESPONSE
        // ----------------------------------

        const result =
            await response.json();


        console.log(
            "Response from n8n:",
            result
        );


        // ----------------------------------
        // GET PROJECTS
        // ----------------------------------

        const projects =
            result.projects;


        if (!Array.isArray(projects)) {

            throw new Error(
                "Invalid n8n response: projects array not found."
            );

        }


        // ----------------------------------
        // DISPLAY
        // ----------------------------------

        displayProjects(projects);


    } catch (error) {

        console.error(error);

        showError(
            error.message ||
            "Something went wrong while generating project ideas."
        );

    } finally {

        // ----------------------------------
        // RESTORE BUTTON
        // ----------------------------------

        generateBtn.disabled = false;

        generateBtn.textContent =
            "✨ Generate Project Ideas";

    }

}


// ==========================================
// LOADING UI
// ==========================================

function showLoading() {

    resultsSection.innerHTML = `

        <div class="results-header">

            <h2>
                Generating Project Ideas...
            </h2>

            <p>
                Our AI is analyzing your skills,
                interests and preferred technologies.
            </p>

        </div>


        <div class="card status-card">

            <p style="color: #9ba5bb;">

                Finding projects that match
                your profile
                <span class="loading-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </span>

            </p>

        </div>

    `;

}


// ==========================================
// DISPLAY PROJECTS
// ==========================================

function displayProjects(projects) {

    resultsSection.innerHTML = `

        <div class="results-header">

            <h2>
                Your Project Ideas
            </h2>

            <p>
                ${projects.length}
                personalized project
                ${projects.length === 1 ? "idea" : "ideas"}
                generated for you.
            </p>

        </div>


        <div class="project-grid">

            ${projects
                .map(
                    (project, index) =>
                        createProjectCard(
                            project,
                            index
                        )
                )
                .join("")}

        </div>

    `;


    // Smooth scroll to results

    resultsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ==========================================
// CREATE PROJECT CARD
// ==========================================

function createProjectCard(
    project,
    index
) {

    const techStack =
        Array.isArray(project.techStack)
            ? project.techStack
            : [];

    const features =
        Array.isArray(project.features)
            ? project.features
            : [];

    const futureImprovements =
        Array.isArray(
            project.futureImprovements
        )
            ? project.futureImprovements
            : [];


    return `

        <article class="project-card">

            <div class="project-number">
                PROJECT ${index + 1}
            </div>


            <h3 class="project-title">
                ${escapeHTML(project.title)}
            </h3>


            <p class="project-description">
                ${escapeHTML(
                    project.description
                )}
            </p>


            <!-- PROBLEM -->

            <div class="project-section">

                <h4>
                    Problem
                </h4>

                <p>
                    ${escapeHTML(
                        project.problem
                    )}
                </p>

            </div>


            <!-- MATCH -->

            <div class="project-section">

                <h4>
                    Why It Matches You
                </h4>

                <p>
                    ${escapeHTML(
                        project.matchReason
                    )}
                </p>

            </div>


            <!-- TECH STACK -->

            <div class="project-section">

                <h4>
                    Tech Stack
                </h4>

                <div class="tag-container">

                    ${
                        techStack.length
                            ? techStack
                                .map(
                                    tech => `
                                        <span class="tag">
                                            ${escapeHTML(
                                                tech
                                            )}
                                        </span>
                                    `
                                )
                                .join("")
                            : `
                                <span class="tag">
                                    Not specified
                                </span>
                            `
                    }

                </div>

            </div>


            <!-- FEATURES -->

            <div class="project-section">

                <h4>
                    Key Features
                </h4>

                ${
                    features.length
                        ? `
                            <ul class="feature-list">

                                ${features
                                    .map(
                                        feature => `
                                            <li>
                                                ${escapeHTML(
                                                    feature
                                                )}
                                            </li>
                                        `
                                    )
                                    .join("")}

                            </ul>
                        `
                        : `
                            <p>
                                No features provided.
                            </p>
                        `
                }

            </div>


            <!-- META -->

            <div class="project-meta">

                <div>

                    <span class="meta-label">
                        Difficulty
                    </span>

                    <span class="meta-value">
                        ${escapeHTML(
                            project.difficulty
                        )}
                    </span>

                </div>


                <div>

                    <span class="meta-label">
                        Estimated Time
                    </span>

                    <span class="meta-value">
                        ${escapeHTML(
                            project.estimatedTime
                        )}
                    </span>

                </div>

            </div>


            <!-- FUTURE IMPROVEMENTS -->

            <div class="project-section">

                <h4>
                    Future Improvements
                </h4>

                ${
                    futureImprovements.length
                        ? `
                            <ul class="feature-list">

                                ${futureImprovements
                                    .map(
                                        improvement => `
                                            <li>
                                                ${escapeHTML(
                                                    improvement
                                                )}
                                            </li>
                                        `
                                    )
                                    .join("")}

                            </ul>
                        `
                        : `
                            <p>
                                No future improvements provided.
                            </p>
                        `
                }

            </div>


            <!-- BUILD BUTTON -->

            <button
                type="button"
                class="build-btn"
                onclick="buildProject(${index})"
            >
                🚀 Build This Project
            </button>

        </article>

    `;

}


// ==========================================
// BUILD PROJECT
// ==========================================

function buildProject(index) {

    const cards =
        document.querySelectorAll(
            ".project-card"
        );

    const selectedCard =
        cards[index];

    if (!selectedCard) {

        return;

    }


    const title =
        selectedCard.querySelector(
            ".project-title"
        )?.textContent || "Project";


    alert(
        `"${title}" selected.\n\n` +
        "The AI Project Builder will be connected next."
    );

}


// ==========================================
// ERROR UI
// ==========================================

function showError(message) {

    resultsSection.innerHTML = `

        <div class="results-header">

            <h2>
                ⚠ Something went wrong
            </h2>

            <p>
                We couldn't generate your project ideas.
            </p>

        </div>


        <div class="card status-card">

            <p style="color: #f87171;">
                ${escapeHTML(message)}
            </p>

        </div>

    `;

}


// ==========================================
// HTML ESCAPE
// ==========================================

function escapeHTML(value) {

    if (
        value === null ||
        value === undefined
    ) {

        return "";

    }

    return String(value)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}