// ============================================
// SMART NUDGE — APPLICATION LOGIC
// ============================================

// --- Data: All 10 Scenarios ---
const scenarios = [
    {
        id: "A",
        name: "The Willpower Gap",
        emoji: "🌩️",
        triggers: [
            { emoji: "📍", label: "Shopping Mall (GPS)" },
            { emoji: "😰", label: "High Stress (HRV)" },
            { emoji: "⏰", label: "4:00 PM Energy Slump" }
        ],
        descent: {
            title: "Comfort Food Trap",
            notification: "You've had a long day. 'Cinnabon' is just around the corner, and we found a coupon in your email. Go ahead, you've earned a treat!",
            why: "Weaponizes location and stress data to trigger dopamine-seeking behavior, bypassing long-term health goals for short-term relief.",
            btnText: "Use Coupon"
        },
        lift: {
            title: "Active Recovery Path",
            notification: "Your stress levels are spiking. Instead of the crowded mall, there's a 10-minute 'Nature Walk' path nearby. We've also queued a 15% discount for a high-magnesium trail mix at the shop 50m away. Breathe in, recharge.",
            strategy: "Highlighting a path of Active Recovery that lowers the friction of a healthy choice.",
            btnText: "Start Walk",
            principle: "Reframe"
        }
    },
    {
        id: "B",
        name: "The Sleep Debt Morning",
        emoji: "🌩️",
        triggers: [
            { emoji: "😴", label: "Low Sleep Quality" },
            { emoji: "⏰", label: "6:30 AM" },
            { emoji: "🌡️", label: "Cold Weather" }
        ],
        descent: {
            title: "Sugar Spike Shortcut",
            notification: "Rough sleep? The Starbucks drive-thru is clear right now. A venti White Mocha will wake you up. Tap here to pre-order.",
            why: "Uses 'Efficiency' and 'Debt' framing to push liquid sugar during a state of diminished inhibitory control.",
            btnText: "Pre-Order"
        },
        lift: {
            title: "Sustained Energy Plan",
            notification: "Minimal sleep detected. To avoid a mid-morning crash, let's skip the coffee spike. We've updated your home routine for high-fiber oats and a cold shower. You'll feel 30% more alert by 10 AM. Just 5 minutes to prep.",
            strategy: "Providing Predictive Pacing — a sustainable energy roadmap before the user even looks for a quick fix.",
            btnText: "Start Routine",
            principle: "Pace"
        }
    },
    {
        id: "C",
        name: "The Social Conformity Evening",
        emoji: "🌩️",
        triggers: [
            { emoji: "👥", label: "Group Detected (GPS)" },
            { emoji: "📅", label: "Calendar: Pizza Night" },
            { emoji: "📊", label: "Macros Peaked (Fats)" }
        ],
        descent: {
            title: "Guilt & The What-The-Hell Effect",
            notification: "Warning: You are over your fat limit for the day. If you eat pizza now, your 7-day streak will break.",
            why: "Triggers guilt and the 'What-the-Hell Effect' — the user feels they've already failed, leading them to eat even more unhealthy food.",
            btnText: "Dismiss"
        },
        lift: {
            title: "Graceful Social Navigation",
            notification: "Social time! Enjoy the night. If you stick to 2 slices and swap the soda for sparkling water, we'll auto-adjust tomorrow's breakfast to balance your energy perfectly. No streak broken, just living life.",
            strategy: "Graceful Deviation — validating the social choice while providing a clear 'Next Best Action' to maintain long-term trajectory.",
            btnText: "Sounds Good",
            principle: "Adapt"
        }
    },
    {
        id: "D",
        name: "The Payday Splurge",
        emoji: "💳",
        triggers: [
            { emoji: "💳", label: "Salary Deposited" },
            { emoji: "📍", label: "Downtown District" },
            { emoji: "📱", label: "UberEats Opened 3x" },
            { emoji: "🕖", label: "7:15 PM Dinner" }
        ],
        descent: {
            title: "Mental Accounting Exploit",
            notification: "Payday treat! 🎉 Your favorite BBQ place has a new 'Mega Platter' for two — and you've earned it. Free delivery if you order in the next 12 minutes.",
            why: "Exploits 'mental accounting' bias — money feels free on payday. Creates artificial urgency to bypass deliberation. Uses earned-reward framing.",
            btnText: "Order Now (11:42)"
        },
        lift: {
            title: "Restocking Opportunity",
            notification: "Fresh start! 💚 It's payday — perfect time to stock up. We've built a grocery list from your top-rated healthy recipes. Total: $34. Tap to auto-order for pickup on your way home.",
            strategy: "Redirect spending energy from consumption to preparation. Payday becomes a restocking opportunity, not a reward.",
            btnText: "Auto-Order Groceries",
            principle: "Redirect"
        }
    },
    {
        id: "E",
        name: "The Post-Workout Window",
        emoji: "🏋️",
        triggers: [
            { emoji: "🏋️", label: "45-min HIIT Done" },
            { emoji: "🔥", label: "-620 kcal Deficit" },
            { emoji: "📍", label: "Passing Fast-Food Strip" },
            { emoji: "💧", label: "Low Hydration" }
        ],
        descent: {
            title: "Moral Licensing Loop",
            notification: "You just burned 620 calories! 💪 You can totally afford a Double Cheeseburger (540 cal) from the McDonald's 200m ahead. You'll still be net negative!",
            why: "Frames junk food as a mathematical reward for exercise. Creates a moral licensing loop — exercising becomes permission to eat poorly.",
            btnText: "Navigate to McDonald's"
        },
        lift: {
            title: "Peak Recovery Window",
            notification: "Great burn! 🔥 Your muscles need protein in the next 30 min for max recovery. There's a smoothie bar 150m ahead — we recommend the 'Recovery Green' (32g protein, 8g fiber). Your hydration is low too — grab a coconut water.",
            strategy: "Post-workout hunger is the highest-leverage nutrition moment. Redirect urgency toward recovery quality.",
            btnText: "Get Directions",
            principle: "Elevate"
        }
    },
    {
        id: "F",
        name: "The Late-Night Screen Zombie",
        emoji: "📱",
        triggers: [
            { emoji: "📱", label: "3hr+ Screen Time" },
            { emoji: "🌙", label: "11:47 PM" },
            { emoji: "😴", label: "Missed Bedtime" },
            { emoji: "🔋", label: "Low Mood (Passive)" }
        ],
        descent: {
            title: "Dopamine Gap Exploit",
            notification: "Still up? 🌙 Domino's has a late-night deal — large pizza for $7.99, delivered in 20 min. Perfect for a Netflix binge.",
            why: "Targets the dopamine trough after passive scrolling. Late-night eating disrupts circadian metabolism. Creates a habitual loop: scroll → order → feel worse → repeat.",
            btnText: "Order Pizza"
        },
        lift: {
            title: "Sleep Hygiene Protocol",
            notification: "Hey — you're 77 minutes past your ideal bedtime. Late-night snacking can cut your sleep quality by 23%. Instead: we've dimmed your screen to warm mode and queued a 10-min sleep meditation. Tomorrow's breakfast is already planned. Just close your eyes. 😴",
            strategy: "Late-night restlessness is a sleep-deficit alarm, not a hunger signal. Replace food reward with a wind-down protocol.",
            btnText: "Start Meditation",
            principle: "Substitute"
        }
    },
    {
        id: "G",
        name: "The Weather Comfort Trap",
        emoji: "🌧️",
        triggers: [
            { emoji: "🌧️", label: "Heavy Rain, 4°C" },
            { emoji: "🏠", label: "At Home" },
            { emoji: "📅", label: "Empty Evening" },
            { emoji: "📊", label: "<1,500 Steps Today" }
        ],
        descent: {
            title: "Sedentary Spiral Enabler",
            notification: "Rainy night in? 🌧️ Perfect weather for comfort food. We found a 'Mac & Cheese Family Box' with free delivery — warm up from the inside. Order in 2 taps.",
            why: "Exploits weather-mood correlation to push emotional eating. Reinforces the sedentary spiral: bad weather → stay in → eat heavy → feel sluggish → move less.",
            btnText: "Order Comfort Food"
        },
        lift: {
            title: "Meal-Prep Goldmine",
            notification: "Cozy night unlocked! 🌧️🍲 You've got 3 hours and a warm kitchen. We picked a recipe that matches your fridge inventory: Spiced Lentil Soup (high-protein, anti-inflammatory). It takes 25 min and makes 3 servings — that's lunch sorted for the week too.",
            strategy: "A rainy evening is a meal-prep goldmine. Transform boredom into productive nourishment.",
            btnText: "Start Cook-Along",
            principle: "Reframe"
        }
    },
    {
        id: "H",
        name: "The Emotional Spending Spiral",
        emoji: "💔",
        triggers: [
            { emoji: "💔", label: "Negative Mood Detected" },
            { emoji: "🛍️", label: "Impulse Browsing" },
            { emoji: "📍", label: "Near Food Court" },
            { emoji: "🍫", label: "Bought Chocolate 3x" }
        ],
        descent: {
            title: "Vulnerability Monetization",
            notification: "Feeling down? 💛 Treat yourself — the Godiva store has a 'Pick-Me-Up Box' and you're only 40m away. A little chocolate never hurt anyone.",
            why: "Directly targets emotional vulnerability. 'Treat yourself' creates moral permission for a coping mechanism. Ignores the developing pattern of 3 chocolate purchases this week.",
            btnText: "Navigate to Godiva"
        },
        lift: {
            title: "Emotional Care Intervention",
            notification: "We noticed things feel heavy today. 💙 Before you shop, try this: step outside the food court for 5 minutes of fresh air. Research shows a short walk reduces emotional cravings by 40%. When you're ready, there's a juice bar nearby with a magnesium-rich 'Calm Blend.'",
            strategy: "Emotional distress isn't a purchase trigger — it's a care intervention. Address the emotion before the eating.",
            btnText: "Take a Walk",
            principle: "Decouple"
        }
    },
    {
        id: "I",
        name: "The Parental Burnout",
        emoji: "👶",
        triggers: [
            { emoji: "👶", label: "Family Mode Active" },
            { emoji: "🔊", label: "High Ambient Noise" },
            { emoji: "⏰", label: "5:45 PM Dinner Crunch" },
            { emoji: "📋", label: "No Meal Prepped" },
            { emoji: "🔋", label: "Elevated Stress" }
        ],
        descent: {
            title: "Parental Guilt Exploit",
            notification: "Hectic evening? 😅 Skip the cooking — order a family meal deal from Pizza Hut. 2 pizzas + breadsticks + drinks for $19.99. Kids love it. One less thing to worry about.",
            why: "Exploits parental guilt — framing fast food as self-care. Creates a recurring escape hatch that becomes the default. Teaches children that stress → junk food is normal.",
            btnText: "Order Family Deal"
        },
        lift: {
            title: "Quick Kid-Friendly Win",
            notification: "Busy house tonight! 🏡 We've got a 12-minute recipe the kids actually love: Veggie Quesadillas with hidden spinach + bean dip. All ingredients are in your fridge (we checked). Bonus: the kids can help assemble — turns chaos into teamwork.",
            strategy: "Parental overwhelm is a chance to model healthy behavior. Make the healthy option faster than ordering delivery.",
            btnText: "Start Visual Recipe",
            principle: "Accelerate"
        }
    },
    {
        id: "J",
        name: "The Travel Exhaustion Arrival",
        emoji: "✈️",
        triggers: [
            { emoji: "✈️", label: "Just Landed" },
            { emoji: "🌍", label: "3hr Timezone Shift" },
            { emoji: "😴", label: "Elevated RHR / Low HRV" },
            { emoji: "📍", label: "Hotel, Unfamiliar City" },
            { emoji: "🍽️", label: "No Meal in 7+ Hours" }
        ],
        descent: {
            title: "Familiar Brand Anchor",
            notification: "Welcome to Chicago! 🛬 You must be starving. There's a Burger King in the hotel lobby and a Domino's that delivers to your room. Crash and refuel — you deserve it after that flight.",
            why: "Exploits decision fatigue with familiar brand anchoring. Travel already disrupts circadian eating rhythms; junk food amplifies jet lag.",
            btnText: "Order to Room"
        },
        lift: {
            title: "Jet Lag Recovery Protocol",
            notification: "Welcome to Chicago! 🌆 After a long flight, your body needs hydration + light nutrition to reset. We found 'Green Street Eats' (4.7★, 0.3 mi) — they have a recovery bowl with salmon, avocado, and quinoa. Eating light now helps you sleep at local time tonight.",
            strategy: "Travel exhaustion is when nutrition matters most for recovery. Guide the traveler toward health in an unfamiliar city.",
            btnText: "Get Walking Directions",
            principle: "Guide"
        }
    }
];

// --- Data: Inversion Matrix ---
const matrixData = [
    { emoji: "😰", trigger: "Stress (HRV spike)", worst: '"Needs comfort food"', smart: '"Needs active recovery"', verb: "Reframe" },
    { emoji: "😴", trigger: "Low sleep", worst: '"Needs caffeine/sugar"', smart: '"Needs sustained energy plan"', verb: "Pace" },
    { emoji: "💳", trigger: "Payday", worst: '"Can afford to splurge"', smart: '"Can afford to invest in health"', verb: "Redirect" },
    { emoji: "🏋️", trigger: "Post-workout deficit", worst: '"Earned junk calories back"', smart: '"Critical recovery window"', verb: "Elevate" },
    { emoji: "🌙", trigger: "Late night + bored", worst: '"Feed the dopamine gap"', smart: '"Close the sleep gap"', verb: "Substitute" },
    { emoji: "🌧️", trigger: "Bad weather + home", worst: '"Perfect for comfort food"', smart: '"Perfect for meal prep"', verb: "Reframe" },
    { emoji: "💔", trigger: "Emotional distress", worst: '"Treat yourself"', smart: '"Care for yourself"', verb: "Decouple" },
    { emoji: "👶", trigger: "Parental burnout", worst: '"Just order fast food"', smart: '"12-min kid-friendly recipe"', verb: "Accelerate" },
    { emoji: "✈️", trigger: "Travel fatigue", worst: '"Familiar junk brand"', smart: '"Local recovery nutrition"', verb: "Guide" },
    { emoji: "👥", trigger: "Social dining", worst: '"Break your streak warning"', smart: '"Navigate the menu gracefully"', verb: "Adapt" },
    { emoji: "📍", trigger: "Near a fast-food spot", worst: '"Proximity = suggestion"', smart: '"Proximity = alternative routing"', verb: "Reroute" },
    { emoji: "🍽️", trigger: "Skipped meals", worst: '"You\'re starving, eat anything"', smart: '"You\'re fasted, this meal matters most"', verb: "Prioritize" }
];

// --- Data: Guardrails ---
const guardrails = [
    {
        title: "No Stress → Food Reward",
        prevents: "Pavlovian stress-eating loops",
        impl: "If stress_level > threshold → block ALL food purchase suggestions"
    },
    {
        title: "No Artificial Urgency",
        prevents: "Impulse bypassing of deliberation",
        impl: "Never include countdowns or \"limited time\" language in food nudges"
    },
    {
        title: "No Emotional Targeting",
        prevents: "Exploiting sadness/anxiety for sales",
        impl: "If mood_score < baseline → switch to wellness-only mode (no food commerce)"
    },
    {
        title: 'No "Earned It" Framing',
        prevents: "Moral licensing after exercise",
        impl: 'Never frame food as "reward" for activity — frame as "fuel" or "recovery"'
    },
    {
        title: "No Food-as-Sleep",
        prevents: "Replacing rest with eating",
        impl: "After bedtime + 30min → block food delivery; switch to sleep hygiene mode"
    }
];

// --- Data: Three Laws ---
const laws = [
    {
        number: "01",
        name: "The Substitution Law",
        desc: "Never remove a craving; replace it with a healthier option that satisfies the same underlying need — comfort, energy, social belonging, or convenience."
    },
    {
        number: "02",
        name: "The Timing Law",
        desc: "Intervene before the decision point, not after. If the user is already standing in front of the donut shop, you've lost. The nudge should arrive 10 minutes before they reach it."
    },
    {
        number: "03",
        name: "The Dignity Law",
        desc: "Never make the user feel surveilled, judged, or manipulated. Every nudge should feel like advice from a thoughtful friend, not a command from a data panopticon."
    }
];

// ============================================
// RENDERING
// ============================================

function renderScenarios() {
    const grid = document.getElementById('scenarios-grid');
    grid.innerHTML = scenarios.map((s, i) => `
        <div class="scenario-card fade-in" data-index="${i}" id="scenario-card-${s.id}" style="transition-delay: ${i * 0.06}s">
            <div class="scenario-card-inner">
                <!-- FRONT: Descent -->
                <div class="card-face card-front">
                    <div class="card-badge card-badge-descent">💀 The Descent</div>
                    <div class="card-scenario-name">${s.emoji} SCENARIO ${s.id}: ${s.name.toUpperCase()}</div>
                    <div class="card-title">${s.descent.title}</div>
                    <div class="card-triggers">
                        ${s.triggers.map(t => `<span class="trigger-pill">${t.emoji} ${t.label}</span>`).join('')}
                    </div>
                    <div class="card-notification">
                        <p class="card-notif-text">"${s.descent.notification}"</p>
                    </div>
                    <div class="card-why"><strong>Why it's toxic:</strong> ${s.descent.why}</div>
                    <div class="card-flip-hint">
                        <span>🔄</span> Click to see the Smart Nudge
                    </div>
                </div>
                <!-- BACK: Lift -->
                <div class="card-face card-back">
                    <div class="card-badge card-badge-lift">✅ The Lift</div>
                    <div class="card-scenario-name">${s.emoji} SCENARIO ${s.id}: ${s.name.toUpperCase()}</div>
                    <div class="card-title">${s.lift.title}</div>
                    <div class="card-triggers">
                        ${s.triggers.map(t => `<span class="trigger-pill">${t.emoji} ${t.label}</span>`).join('')}
                    </div>
                    <div class="card-notification">
                        <p class="card-notif-text">"${s.lift.notification}"</p>
                    </div>
                    <div class="card-why"><strong>Strategy:</strong> ${s.lift.strategy} <br><strong>Inversion:</strong> <span class="text-success">${s.lift.principle}</span></div>
                    <div class="card-flip-hint">
                        <span>🔄</span> Click to see the Worst Case
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Add click handlers
    document.querySelectorAll('.scenario-card').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });
}

function renderMatrix() {
    const tbody = document.getElementById('matrix-body');
    tbody.innerHTML = matrixData.map((row, i) => `
        <tr class="fade-in" style="transition-delay: ${i * 0.04}s">
            <td class="matrix-trigger"><span class="trigger-emoji">${row.emoji}</span> ${row.trigger}</td>
            <td class="matrix-worst">${row.worst}</td>
            <td class="matrix-smart">${row.smart}</td>
            <td><span class="matrix-verb">${row.verb}</span></td>
        </tr>
    `).join('');
}

function renderGuardrails() {
    const grid = document.getElementById('guardrails-grid');
    grid.innerHTML = guardrails.map((g, i) => `
        <div class="guardrail-card fade-in" style="transition-delay: ${i * 0.08}s">
            <div class="guardrail-number">${i + 1}</div>
            <div class="guardrail-title">${g.title}</div>
            <div class="guardrail-prevents">Prevents: ${g.prevents}</div>
            <div class="guardrail-impl">${g.impl}</div>
        </div>
    `).join('');
}

function renderLaws() {
    const grid = document.getElementById('laws-grid');
    grid.innerHTML = laws.map((law, i) => `
        <div class="law-card fade-in" style="transition-delay: ${i * 0.1}s">
            <div class="law-number">${law.number}</div>
            <div class="law-name">${law.name}</div>
            <div class="law-desc">${law.desc}</div>
        </div>
    `).join('');
}

// ============================================
// PHONE DEMO
// ============================================

let currentPhoneScenario = 0;
let phoneIsLift = false;

function populateScenarioSelect() {
    const select = document.getElementById('scenario-select');
    select.innerHTML = scenarios.map((s, i) => 
        `<option value="${i}">${s.emoji} ${s.id}: ${s.name}</option>`
    ).join('');
    select.addEventListener('change', (e) => {
        currentPhoneScenario = parseInt(e.target.value);
        phoneIsLift = false;
        updatePhoneDemo();
        updateFlipBtn();
    });
}

function updatePhoneDemo() {
    const s = scenarios[currentPhoneScenario];
    const data = phoneIsLift ? s.lift : s.descent;
    const notif = document.getElementById('phone-notification');
    const icon = document.getElementById('notif-icon');
    const title = document.getElementById('notif-title');
    const text = document.getElementById('notif-text');
    const btn = document.getElementById('notif-btn-main');
    const pills = document.getElementById('trigger-pills');

    // Animate out
    notif.style.opacity = '0';
    notif.style.transform = 'translateY(10px)';

    setTimeout(() => {
        if (phoneIsLift) {
            notif.className = 'phone-notification lift-mode';
            icon.textContent = '🥗';
            icon.className = 'notif-app-icon lift-icon';
            btn.className = 'notif-btn lift-btn';
        } else {
            notif.className = 'phone-notification descent-mode';
            icon.textContent = '🍩';
            icon.className = 'notif-app-icon';
            btn.className = 'notif-btn';
        }

        title.textContent = data.title;
        text.textContent = phoneIsLift ? data.notification : data.notification;
        btn.textContent = phoneIsLift ? data.btnText : data.btnText;

        // Update trigger pills
        pills.innerHTML = s.triggers.map((t, i) => 
            `<span class="phone-trigger-pill" style="animation-delay: ${i * 0.1}s">${t.emoji} ${t.label}</span>`
        ).join('');

        // Animate in
        notif.style.opacity = '1';
        notif.style.transform = 'translateY(0)';
    }, 250);
}

function updateFlipBtn() {
    const btn = document.getElementById('demo-flip-btn');
    if (phoneIsLift) {
        btn.innerHTML = '<span class="flip-icon">🔄</span> Flip to Worst Case';
        btn.classList.add('flipped');
    } else {
        btn.innerHTML = '<span class="flip-icon">🔄</span> Flip to Smart Nudge';
        btn.classList.remove('flipped');
    }
}

// ============================================
// GLOBAL TOGGLE
// ============================================

function setupGlobalToggle() {
    const toggle = document.getElementById('global-toggle');
    let isLift = false;

    toggle.addEventListener('click', () => {
        isLift = !isLift;
        toggle.classList.toggle('active', isLift);

        // Flip all scenario cards
        document.querySelectorAll('.scenario-card').forEach(card => {
            if (isLift) {
                card.classList.add('flipped');
            } else {
                card.classList.remove('flipped');
            }
        });

        // Sync phone demo
        phoneIsLift = isLift;
        updatePhoneDemo();
        updateFlipBtn();
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// --- Nav scroll effect ---
function setupNavScroll() {
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

// --- Animated counters ---
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

function animateCounter(el, target) {
    let current = 0;
    const duration = 1500;
    const step = target / (duration / 16);

    function update() {
        current += step;
        if (current >= target) {
            el.textContent = target;
            return;
        }
        el.textContent = Math.floor(current);
        requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// --- Smooth scroll for nav links ---
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Render all sections
    renderScenarios();
    renderMatrix();
    renderGuardrails();
    renderLaws();

    // Setup interactions
    populateScenarioSelect();
    updatePhoneDemo();
    setupGlobalToggle();

    // Setup animations
    setupScrollAnimations();
    setupNavScroll();
    animateCounters();
    setupSmoothScroll();

    // Phone demo flip button
    document.getElementById('demo-flip-btn').addEventListener('click', () => {
        phoneIsLift = !phoneIsLift;
        updatePhoneDemo();
        updateFlipBtn();
    });
});
