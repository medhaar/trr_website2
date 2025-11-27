document.addEventListener("DOMContentLoaded", () => {
    const container = document.createElement("div");
    container.className = "container";

    // Header Section
    const header = document.createElement("div");
    header.className = "header";
    header.innerHTML = `
        <h1>About Us</h1>
        <p>🌱 A Little Story About Why We’re Here</p>
        <p><em>P.S. This one’s a little long, but please do read</em></p>
    `;
    container.appendChild(header);

    // Story Section
    const story = document.createElement("div");
    story.className = "story";
    story.innerHTML = `
        <p>Nine months ago, two friends - a CA and a lawyer, also full-time traders were drowning in market noise.</p>
        <p>Every morning, our phones buzzed with <em>“hot tips”</em>, <em>“exclusive access”</em>, and <em>“get-rich”</em> promises that led nowhere.</p>
        <p>Every good source had a paywall. The rest were full of ads and clutter.</p>
        <p>So back in <em>February</em>, we decided to change that. Since then, we’ve been delivering <strong>high-quality, no-nonsense finance content</strong> every single day - for people who value clarity over chaos.</p>
        <p>We thought - <em>there has to be a better way.</em> So we built one.</p>
        <p>A space that’s calm amidst the noise. A finance community that respects your time, your intelligence, and your inbox.</p>
        <ul>
            <li>No spam.</li>
            <li>No stock tips.</li>
            <li>No “get rich quick” nonsense.</li>
            <li>Just clarity.</li>
        </ul>
        <p>Every day, we read <em>everything</em> - from premium sources (yes, we pay for them) and pick what truly matters. Then we simplify it. So you can read it in just 2 minutes, anytime.</p>
        <p>Our daily formats:</p>
        <ul>
            <li>🌅 <strong>Morning Bulletin</strong> – your quick morning brief</li>
            <li>🌇 <strong>Market Round-Up</strong> – the day’s highlights</li>
            <li>🌊 <strong>Deep Dive</strong> – one key topic, explained simply</li>
        </ul>
        <p>A few thoughtful messages a day. No noise, just insight.</p>
        <p>And if you love learning (like we do), check out our <strong>micro-course series</strong> - short daily lessons on money, investing, and building smarter portfolios.</p>
        <p>You’ll find them on our <a href="https://whatsapp.com/channel/0029Vb6CqWN6LwHbc5zcyK3h" target="_blank">WhatsApp Channel</a> (and we share some here too).</p>
        <p>We’re not just another finance group. We’re a community built on trust. For people who want to stay informed without losing peace of mind.</p>
        <p>Thank you - for being here, for trusting us, and for believing that finance news can actually be <em>worth reading.</em></p>
        <p>We’re just getting started. Bring your friends along because good things are better when shared.</p>
        <p>❤️ <em>Welcome to the family.</em> Let’s make this India’s most trusted finance community, together.</p>
        <p><em>*React ❤️ if you support our mission and thank you for giving us and yourself a chance to be 1% better everyday.*</em></p>
    `;
    container.appendChild(story);

    // Co-founders Section
    const coFounders = document.createElement("div");
    coFounders.className = "co-founders";
    coFounders.innerHTML = `
        <div class="co-founder">
            <img src="cofounder1.jpg" alt="Co-founder 1">
            <h2>Co-founder 1</h2>
            <p>Co-founder 1 is passionate about innovation and excellence.</p>
        </div>
        <div class="co-founder">
            <img src="cofounder2.jpg" alt="Co-founder 2">
            <h2>Co-founder 2</h2>
            <p>Co-founder 2 brings years of experience and leadership to the team.</p>
        </div>
    `;
    container.appendChild(coFounders);

    // Append to body
    document.body.appendChild(container);
});