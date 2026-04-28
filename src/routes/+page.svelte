<script>
	import { Canvas, T } from '@threlte/core';
	import { OrbitControls } from '@threlte/extras';
	import { onMount } from 'svelte';
	import HyperspeedStarfieldScene from '$lib/components/HyperspeedStarfieldScene.svelte';
	import MagicalOrbAboutScene from '$lib/components/MagicalOrbAboutScene.svelte';
	import FibonacciBridgeScene from '$lib/components/FibonacciBridgeScene.svelte';
import GeometryTextureSpheresScene from '$lib/components/GeometryTextureSpheresScene.svelte';
	const projects = [
		{
			title: 'HR Software (Employee Management)',
			stack: 'FASTAPI / ANGULAR',
			image: '/projects/',
			accent: '#36d7ff',
			summary: 'Attendance, payroll, performance tracking, leave workflows, and automated reporting dashboards.',
			highlights: ['Employee lifecycle workflows', 'Payroll + compliance operations', 'Automated reporting dashboards']
		},
		{
			title: 'Enterprise ERP Solution',
			stack: 'FASTAPI / ANGULAR',
			image: '/projects/erp-solution.jpg',
			accent: '#7f8bff',
			summary: 'Raw material, stock, and workflow automation with role-based access and centralized dashboards.',
			highlights: ['Inventory + procurement control', 'Role-based operations', 'Centralized business dashboards']
		},
		{
			title: 'Cab Booking System',
			stack: 'IONIC / NODE.JS',
			image: '/projects/cab-booking.jpg',
			accent: '#57c8ff',
			summary: 'Ride booking, fare calculation, live map tracking, and real-time trip status for local and intercity rides.',
			highlights: ['Real-time ride lifecycle', 'Fare + trip calculation', 'Live tracking with map integrations']
		},
		{
			title: 'Jewellery eCommerce Platform',
			stack: 'REACT / EXPRESS',
			image: '/projects/',
			accent: '#64e0c4',
			summary: 'Responsive product catalog, cart, checkout, and order modules with secure payments and authentication.',
			highlights: ['Conversion-focused storefront', 'Secure checkout flows', 'Order and customer management']
		},
		{
			title: 'VIP Mobile Number eCommerce',
			stack: 'IONIC / PHP CI',
			image: '/projects/',
			accent: '#9a82ff',
			summary: 'Buy/sell modules for premium mobile numbers with secure transactions and real-time order tracking.',
			highlights: ['Marketplace buy/sell flow', 'Secure transaction handling', 'Real-time order updates']
		},
		{
			title: 'Learning Management System (LMS)',
			stack: 'REACT / FASTAPI',
			image: '/2.png',
			accent: '#4fd1ff',
			summary: 'Student and Teacher portals covering admission, fees, lectures, and attendance with user-friendly dashboards.',
			highlights: ['Multi-role academic portal', 'Admissions, fees, lectures', 'Attendance + performance views']
		}
	];

const skills = [
	{
		title: 'Front-End',
		icon: 'layout',
		accent: '#38dfff',
		accentSoft: '56,223,255',
		description: 'Angular, Ionic, ReactJS, HTML5, CSS3, TypeScript, JavaScript, AJAX, jQuery'
	},
	{
		title: 'Back-End',
		icon: 'server',
		accent: '#bf7cff',
		accentSoft: '191,124,255',
		description: 'Python (FastAPI, Django), Node.js (Express.js), PHP (CodeIgniter)'
	},
	{
		title: 'Databases',
		icon: 'database',
		accent: '#32dcff',
		accentSoft: '50,220,255',
		description: 'MySQL, PostgreSQL, SQLite, MongoDB'
	},
	{
		title: 'Integrations',
		icon: 'link',
		accent: '#64a2ff',
		accentSoft: '100,162,255',
		description: 'Payment Gateway, SMS Gateway, Google Maps, Ola Maps'
	},
	{
		title: 'DevOps & Tools',
		icon: 'wrench',
		accent: '#ff9f4d',
		accentSoft: '255,159,77',
		description: 'Git, GitHub, AWS, Google Cloud, cPanel, Postman, REST APIs, Debugging'
	},
	{
		title: 'Languages',
		icon: 'language',
		accent: '#35e6b5',
		accentSoft: '53,230,181',
		description: 'English, Hindi, Marathi'
	}
];

	let mouseX = $state(0);
	let mouseY = $state(0);
	let scrollProgress = $state(0);
	let pageScrollY = $state(0);
	let bridgeProgress = $state(0);
	let showBridge = $state(false);
	let educationProgress = $state(0);
	let showEducationBridge = $state(false);
	let showLoader = $state(true);
	let aboutSection;
	let projectsSection;
	let educationSection;
	let contactSection;
	let brokenProjectImages = $state({});

	const markProjectImageBroken = (title) => {
		brokenProjectImages[title] = true;
	};

	onMount(() => {
		const loaderTimer = window.setTimeout(() => {
			showLoader = false;
		}, 2800);

		const onMouseMove = (e) => {
			mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
			mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
		};

		const onScroll = () => {
			pageScrollY = window.scrollY;
			const p = Math.min(window.scrollY / window.innerHeight, 1);
			scrollProgress = p;

			if (aboutSection && projectsSection) {
				const start = aboutSection.offsetTop - 200;
				const end = projectsSection.offsetTop + 50;
				const raw = (window.scrollY - start) / Math.max(end - start, 1);
				bridgeProgress = Math.max(0, Math.min(1, raw));
				showBridge = window.scrollY >= start && window.scrollY < end;
			}

			if (educationSection && contactSection) {
				const eduStart = educationSection.offsetTop - window.innerHeight * 0.8;
				const eduEnd = contactSection.offsetTop + contactSection.offsetHeight - window.innerHeight * 0.15;
				const rawEdu = (window.scrollY - eduStart) / Math.max(eduEnd - eduStart, 1);
				educationProgress = Math.max(0, Math.min(1, rawEdu));
				showEducationBridge = window.scrollY >= eduStart && window.scrollY < eduEnd;
			}
		};

		window.addEventListener('mousemove', onMouseMove, { passive: true });
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();

		const revealNodes = Array.from(document.querySelectorAll('.revealOnScroll'));
		const revealObserver = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add('inView');
						if (entry.target.classList.contains('experience')) {
							entry.target.classList.remove('playTextFx');
							void entry.target.offsetWidth;
							entry.target.classList.add('playTextFx');
						}
					}
				}
			},
			{ threshold: 0.1, rootMargin: '0px 0px -8% 0px' }
		);
		revealNodes.forEach((node) => {
			if (node.getBoundingClientRect().top < window.innerHeight * 0.9) {
				node.classList.add('inView');
				if (node.classList.contains('experience')) {
					node.classList.add('playTextFx');
				}
			}
			revealObserver.observe(node);
		});

		return () => {
			window.clearTimeout(loaderTimer);
			window.removeEventListener('mousemove', onMouseMove);
			window.removeEventListener('scroll', onScroll);
			revealObserver.disconnect();
		};
	});
</script>

{#if showLoader}
	<div class="loader">
		<div class="loaderShell">
			<div class="loaderText">
				<h1>LOADING</h1>
				<p>Crafting a fast, thoughtful full-stack experience</p>
			</div>
			<div class="loaderBar" aria-hidden="true">
				<span class="loaderBarFill"></span>
			</div>
		</div>
	</div>
{:else}
<main class="page">
	<header class="topBar">
		<div class="brandChip">
			<img class="brandLogo" src="/Manalilogo.jpg" alt="Manali logo" />
			<span>MANALI</span>
		</div>
		<nav class="topNav">
			<a href="#about">About</a>
			<a href="#experience">Experience</a>
			<a href="#skills">Skills</a>
			<a href="#projects">Projects</a>
			<a href="#education">Education</a>
			<a href="#contact">Let's Talk</a>
		</nav>
	</header>

	{#if showBridge}
		<div class="sectionBridgeBg sectionBridgeBgShow">
			<Canvas>
				<T.PerspectiveCamera makeDefault position={[0, 0, 5.3]} />
				<T.AmbientLight intensity={0.32} />
				<T.HemisphereLight args={['#8fd8ff', '#050913', 0.8]} />
				<T.PointLight position={[-0.6, 0.4, 2.2]} intensity={2.2} color="#63ccff" />
				<T.PointLight position={[-1.4, -0.3, 1.8]} intensity={1.7} color="#9f6dff" />
				<FibonacciBridgeScene progress={bridgeProgress} {mouseX} {mouseY} />
			</Canvas>
		</div>
	{/if}

	{#if showEducationBridge}
		<div class="educationBridgeBg educationBridgeBgShow" aria-hidden="true">
			<Canvas>
				<T.PerspectiveCamera makeDefault position={[0, 0, 6.8]} />
				<T.AmbientLight intensity={0.32} />
				<T.PointLight position={[2, 1.3, 2.1]} intensity={1.9} color="#6dd7ff" />
				<T.PointLight position={[-2, -0.7, 2.3]} intensity={1.35} color="#8d78ff" />
				<GeometryTextureSpheresScene progress={educationProgress} scrollY={pageScrollY} {mouseX} {mouseY} />
			</Canvas>
		</div>
	{/if}

	<section class="hero">
		<div class="canvasWrap">
			<Canvas>
				<T.PerspectiveCamera
					makeDefault
					position={[0, 0.1, 7.4]}
					rotation={[mouseY * 0.045, mouseX * 0.05, 0]}
				>
					<OrbitControls enableZoom={false} enablePan={false} />
				</T.PerspectiveCamera>

				<T.AmbientLight intensity={0.9} />
				<T.PointLight position={[2.4, 1.8, 2.8]} intensity={2.6} color="#53d5ff" />
				<T.PointLight position={[-2.5, -1, 2.4]} intensity={2.1} color="#9a66ff" />

				<HyperspeedStarfieldScene {mouseX} {mouseY} {scrollProgress} />
			</Canvas>
		</div>

		<div
			class="heroText"
			style={`opacity:${1 - scrollProgress * 1.15}; transform:translate(-50%, calc(-50% - ${scrollProgress * 120}px));`}
		>
			<h1>MANALI DHONGADE</h1>
			<h2>FULL STACK DEVELOPER</h2>
			<p>Building scalable web & mobile products</p>
			<div class="btns">
				<a href="#projects">View Work</a>
				<a href="#contact">Hire Me</a>
			</div>
		</div>
	</section>

	<section class="about" id="about" bind:this={aboutSection}>
		<div class="aboutVisual">
			<div class="aboutImageWrap">
				<img class="aboutImage" src="/p2.png" alt="Manali portrait" />
			</div>
		</div>

		<div class="aboutContent">
			<p class="aboutKicker">About Me</p>
			<h2>Full Stack Developer Building Scalable Digital Products</h2>
			<p class="aboutLead">
				I help businesses design, build, and ship reliable web/mobile platforms with clean architecture,
				strong performance, and user-focused experiences.
			</p>
			<p>
				With 4+ years of hands-on delivery, I have built production systems across HRMS, ERP, eCommerce,
				LMS, and booking domains using Angular, React, Ionic, FastAPI, Node.js, and PostgreSQL/MySQL.
			</p>

			<div class="aboutList">
				<div class="aboutListItem">End-to-end ownership from planning to deployment.</div>
				<div class="aboutListItem">Robust REST APIs, integrations, and scalable data models.</div>
				<div class="aboutListItem">Cloud-ready delivery using AWS/GCP and modern Dev workflows.</div>
			</div>

			<div class="aboutMeta">
				<span>4+ Years Experience</span>
				<span>Enterprise + Product Engineering</span>
				<span>Open to impactful full-stack roles</span>
			</div>

			<div class="aboutActions">
				<a href="#projects">See Projects</a>
				<a href="#contact">Work With Me</a>
			</div>
		</div>
	</section>

	<section class="experience revealOnScroll" id="experience">
		<div class="experienceHead revealOnScroll">
			<p class="experienceKicker">Experience</p>
			<h2>Work History</h2>
			<p>
				Hands-on full stack delivery across enterprise and product environments, focused on scalable
				architecture and reliable releases.
			</p>
		</div>

		<article class="experienceCard revealOnScroll">
			<div class="experienceTop">
				<div>
					<h3>Full Stack Developer</h3>
					<p>A2Z IT HUB PVT LTD</p>
				</div>
				<span>Nov 2021 - Present</span>
			</div>

			<div class="experienceList">
				<div class="experienceItem" style="--i:0">Designed and delivered HRMS, ERP, LMS, eCommerce, and booking systems.</div>
				<div class="experienceItem" style="--i:1">Built APIs and backend services using FastAPI, Django, Node.js, and CodeIgniter.</div>
				<div class="experienceItem" style="--i:2">Developed responsive web/mobile apps with Angular, React, and Ionic.</div>
				<div class="experienceItem" style="--i:3">Integrated payment gateways, SMS services, Google Maps, and Ola Maps APIs.</div>
				<div class="experienceItem" style="--i:4">Optimized MySQL/PostgreSQL queries and improved application performance.</div>
				<div class="experienceItem" style="--i:5">Managed deployments and environments across AWS and Google Cloud.</div>
			</div>
		</article>
	</section>

	<section class="skills revealOnScroll" id="skills">
		<div class="skillsHead revealOnScroll">
			<p class="skillsKicker">Skills</p>
			<h2>Skills</h2>
			<p>Technologies used to deliver production-ready web and mobile systems.</p>
		</div>
		<div class="skillsGrid">
			{#each skills as skill}
				<article
					class="skillCard revealOnScroll"
					style={`--accent:${skill.accent}; --accent-soft:${skill.accentSoft};`}
				>
					<div class="skillIcon" aria-hidden="true">
						{#if skill.icon === 'layout'}
							<svg viewBox="0 0 24 24">
								<rect x="3.5" y="4" width="17" height="16" rx="2.4"></rect>
								<line x1="3.5" y1="10" x2="20.5" y2="10"></line>
								<line x1="10" y1="10" x2="10" y2="20"></line>
							</svg>
						{:else if skill.icon === 'server'}
							<svg viewBox="0 0 24 24">
								<rect x="4" y="4.5" width="16" height="6" rx="2"></rect>
								<rect x="4" y="13.5" width="16" height="6" rx="2"></rect>
								<circle cx="8" cy="7.5" r="0.8" fill="currentColor" stroke="none"></circle>
								<circle cx="8" cy="16.5" r="0.8" fill="currentColor" stroke="none"></circle>
							</svg>
						{:else if skill.icon === 'database'}
							<svg viewBox="0 0 24 24">
								<ellipse cx="12" cy="6" rx="6.5" ry="2.8"></ellipse>
								<path d="M5.5 6v6c0 1.6 2.9 2.8 6.5 2.8s6.5-1.2 6.5-2.8V6"></path>
								<path d="M5.5 12v6c0 1.6 2.9 2.8 6.5 2.8s6.5-1.2 6.5-2.8v-6"></path>
							</svg>
						{:else if skill.icon === 'link'}
							<svg viewBox="0 0 24 24">
								<path d="M9.2 14.8 6.8 17.2a3.4 3.4 0 1 1-4.8-4.8l2.6-2.6a3.4 3.4 0 0 1 4.8 0"></path>
								<path d="m14.8 9.2 2.4-2.4a3.4 3.4 0 1 1 4.8 4.8l-2.6 2.6a3.4 3.4 0 0 1-4.8 0"></path>
								<line x1="8.5" y1="15.5" x2="15.5" y2="8.5"></line>
							</svg>
						{:else if skill.icon === 'wrench'}
							<svg viewBox="0 0 24 24">
								<path d="M21 6.2a5.1 5.1 0 0 1-6.7 4.8L7.2 18.1a2.2 2.2 0 0 1-3.1-3.1l7.1-7.1A5.1 5.1 0 0 1 16 1.2l-2.7 2.7.3 2.1 2.1.3Z"></path>
							</svg>
						{:else}
							<svg viewBox="0 0 24 24">
								<path d="M4.5 9.2a3.7 3.7 0 0 1 5.2 0"></path>
								<path d="M14.3 9.2a3.7 3.7 0 0 1 5.2 0"></path>
								<path d="M3.2 20.2h17.6"></path>
								<path d="M12 4v16"></path>
								<path d="m8.8 16.2 3.2 3.2 3.2-3.2"></path>
							</svg>
						{/if}
					</div>
					<h3>{skill.title}</h3>
					<p>{skill.description}</p>
				</article>
			{/each}
		</div>
	</section>

	<section class="projects" id="projects" bind:this={projectsSection}>
		<p class="projectsKicker">Works</p>
		<h2>Selected Projects</h2>
		<p class="projectsLead">
			Production-ready platforms built across HRMS, ERP, eCommerce, mobility, and learning systems.
		</p>
		<div class="grid">
			{#each projects as project}
				<article class="card projectCard">
					<div class="projectMedia" style={`--project-accent:${project.accent};`}>
						{#if project.image && !brokenProjectImages[project.title]}
							<img
								src={project.image}
								alt={project.title}
								loading="lazy"
								on:error={() => markProjectImageBroken(project.title)}
							/>
						{:else}
							<div class="projectMediaFallback">
								<span>{project.stack}</span>
							</div>
						{/if}
					</div>
					<div class="projectTop">
						<h3>{project.title}</h3>
						<span>{project.stack}</span>
					</div>
					<p class="projectSummary">{project.summary}</p>
					<div class="projectPoints">
						{#each project.highlights as point}
							<div class="projectPoint">{point}</div>
						{/each}
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="education revealOnScroll" id="education" bind:this={educationSection}>
		<div class="educationHead revealOnScroll">
			<p>Education</p>
			<h2>Academic Background</h2>
		</div>
		<div class="educationGrid">
			<article class="educationCard revealOnScroll">
				<span>Sept 2020 - Apr 2022</span>
				<h3>Master of Computer Science</h3>
				<p>Pune University</p>
			</article>
			<article class="educationCard revealOnScroll">
				<span>July 2016 - Apr 2020</span>
				<h3>Bachelor of Computer Science</h3>
				<p>Pune University</p>
			</article>
		</div>
	</section>

	<section class="contact" id="contact" bind:this={contactSection}>
		<div class="contactWrap revealOnScroll">
			<h2>Let's Build Something <span>Impactful</span></h2>
			<p>Open to full-time roles and freelance opportunities in full-stack product engineering.</p>
			<form class="contactForm" on:submit|preventDefault>
				<div class="contactRow">
					<input type="text" placeholder="Name" aria-label="Name" />
					<input type="email" placeholder="Email" aria-label="Email" />
				</div>
				<textarea rows="5" placeholder="Message" aria-label="Message"></textarea>
				<button type="submit">Send Message</button>
			</form>
		</div>
	</section>
</main>
{/if}

<style>
	:global(html, body) {
		margin: 0;
		padding: 0;
		background: #04050a;
		color: #ffffff;
		font-family: Inter, Segoe UI, Arial, sans-serif;
		scroll-behavior: smooth;
	}

	.page {
		min-height: 100vh;
		background:
			radial-gradient(circle at 20% 0%, rgba(0, 174, 255, 0.13), transparent 35%),
			radial-gradient(circle at 80% 0%, rgba(145, 83, 255, 0.14), transparent 30%),
			#04050a;
	}

	.topBar {
		position: fixed;
		top: 16px;
		left: 50%;
		transform: translateX(-50%);
		width: min(1120px, calc(100% - 24px));
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 8px 10px;
		border-radius: 999px;
		background: rgba(12, 15, 24, 0.78);
		border: 1px solid rgba(118, 205, 255, 0.2);
		box-shadow: 0 12px 30px rgba(0, 0, 0, 0.32);
		backdrop-filter: blur(10px);
		z-index: 30;
	}

	.brandChip {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.08em;
		color: #e6f5ff;
		padding: 6px 8px;
		border-radius: 999px;
	}

	.brandLogo {
		width: 28px;
		height: 28px;
		border-radius: 999px;
		object-fit: cover;
		display: block;
		border: 1px solid rgba(206, 235, 255, 0.45);
		box-shadow: 0 0 0 1px rgba(108, 214, 255, 0.22), 0 0 14px rgba(72, 189, 255, 0.25);
	}

	.topNav {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 2px;
		border-radius: 999px;
		background: rgba(24, 30, 44, 0.6);
		border: 1px solid rgba(133, 226, 255, 0.16);
	}

	.topNav a {
		text-decoration: none;
		color: #d8e9ff;
		font-size: 13px;
		font-weight: 600;
		padding: 9px 14px;
		border-radius: 999px;
		transition: color 0.2s ease, background 0.25s ease, transform 0.25s ease;
	}

	.topNav a:hover {
		color: #042335;
		background: linear-gradient(120deg, #76f0ff, #66a8ff);
		transform: translateY(-1px);
	}

	.sectionBridgeBg {
		position: fixed;
		inset: 0;
		z-index: 1;
		pointer-events: none;
		opacity: 0;
		transition: opacity 0.35s ease;
	}

	.sectionBridgeBgShow {
		opacity: 1;
	}

	.educationBridgeBg {
		position: fixed;
		inset: 0;
		z-index: 1;
		pointer-events: none;
		opacity: 0;
		transition: opacity 0.35s ease;
	}

	.educationBridgeBgShow {
		opacity: 0.62;
	}

	.loader {
		position: fixed;
		inset: 0;
		z-index: 1000;
		background:
			linear-gradient(120deg, rgba(16, 48, 60, 0.45), rgba(8, 13, 24, 0.88) 42%, rgba(23, 13, 43, 0.55)),
			#070b14;
		display: grid;
		place-items: center;
		overflow: hidden;
	}

	.loaderShell {
		width: min(760px, 92vw);
		text-align: center;
	}

	.loaderText {
		margin-bottom: 18px;
	}

	.loaderText h1 {
		margin: 0;
		font-size: clamp(2.3rem, 9vw, 5.2rem);
		font-weight: 800;
		letter-spacing: 0.1em;
		background: linear-gradient(90deg, #3fd7ff 0%, #59b8ff 45%, #8c7cff 100%);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		text-shadow: 0 0 22px rgba(83, 195, 255, 0.24);
	}

	.loaderText p {
		margin-top: 10px;
		color: #9ec1de;
		font-size: clamp(0.92rem, 2.2vw, 1.12rem);
		letter-spacing: 0.04em;
		animation: loaderMessagePulse 1.35s ease-in-out infinite;
	}

	.loaderText p::after {
		content: '...';
		display: inline-block;
		overflow: hidden;
		width: 0;
		vertical-align: bottom;
		animation: loaderDots 1.1s steps(4, end) infinite;
	}

	.loaderBar {
		height: 14px;
		border-radius: 999px;
		border: 1px solid rgba(89, 183, 255, 0.32);
		background: rgba(5, 14, 24, 0.75);
		box-shadow: inset 0 0 14px rgba(60, 181, 255, 0.14);
		overflow: hidden;
	}

	.loaderBarFill {
		display: block;
		height: 100%;
		width: 0%;
		background: linear-gradient(90deg, #2ad7ff 0%, #53bbff 45%, #8c7cff 100%);
		box-shadow: 0 0 20px rgba(63, 204, 255, 0.45);
		animation: loaderFill 2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
	}

	@keyframes loaderMessagePulse {
		0%, 100% { opacity: 0.45; }
		50% { opacity: 1; }
	}

	@keyframes loaderFill {
		0% { width: 0%; }
		100% { width: 100%; }
	}

	@keyframes loaderDots {
		0% { width: 0; }
		100% { width: 1.4em; }
	}

	.hero {
		position: relative;
		height: 100vh;
		min-height: 620px;
		overflow: hidden;
	}

	.canvasWrap {
		position: absolute;
		inset: 0;
	}

	.heroText {
		position: absolute;
		top: 50%;
		left: 50%;
		width: min(900px, 90%);
		text-align: center;
		z-index: 10;
		will-change: transform, opacity;
		transition: opacity 0.2s linear;
	}

	.heroText h1 {
		margin: 0;
		font-size: clamp(2rem, 6.3vw, 4.7rem);
		letter-spacing: 0.05em;
		text-shadow: 0 0 30px rgba(87, 210, 255, 0.45);
	}

	.heroText h2 {
		margin: 10px 0 14px;
		font-size: clamp(1.1rem, 3.4vw, 2rem);
		color: #6be3ff;
		letter-spacing: 0.08em;
	}

	.heroText p {
		margin: 0 auto;
		max-width: 700px;
		color: #c5d2e8;
		font-size: clamp(0.95rem, 2vw, 1.2rem);
	}

	.btns {
		margin-top: 28px;
		display: flex;
		gap: 12px;
		justify-content: center;
		flex-wrap: wrap;
	}

	.btns a {
		display: inline-block;
		padding: 12px 22px;
		border-radius: 999px;
		text-decoration: none;
		color: #dff8ff;
		border: 1px solid rgba(110, 229, 255, 0.7);
		background: rgba(5, 28, 44, 0.45);
		box-shadow: inset 0 0 20px rgba(66, 203, 255, 0.12);
		transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
	}

	.btns a:hover {
		transform: translateY(-2px);
		background: rgba(67, 221, 255, 0.2);
		box-shadow: 0 12px 24px rgba(59, 201, 255, 0.25);
	}

	.about {
		padding: 90px 8% 70px;
		display: grid;
		grid-template-columns: 1fr 1.15fr;
		gap: 34px;
		align-items: center;
		position: relative;
		z-index: 2;
	}

	.aboutVisual {
		min-height: 380px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.aboutImageWrap {
		width: min(440px, 92%);
		aspect-ratio: 1 / 1.05;
	}

	.aboutImage {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
        transform:scaleX(-1);
        border-radius:15px;
}

	.aboutContent h2 {
		margin: 6px 0 14px;
		font-size: clamp(1.7rem, 3vw, 2.6rem);
		color: white;
		line-height: 1.2;
	}

	.aboutKicker {
		margin: 0;
		color: #88e8ff;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		font-size: 12px;
	}

	.aboutContent p {
		color: #c2d0e5;
		line-height: 1.6;
		margin: 0 0 12px;
	}

	.aboutLead {
		font-size: 1.06rem;
		color: #d9e8f8;
		max-width: 62ch;
	}

	.aboutList {
		display: grid;
		gap: 8px;
		margin-top: 12px;
	}

	.aboutListItem {
		color: #b9cde7;
		padding-left: 18px;
		position: relative;
	}

	.aboutListItem::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.62em;
		width: 8px;
		height: 8px;
		border-radius: 999px;
		background: linear-gradient(145deg, #64d9ff, #87f5ff);
		box-shadow: 0 0 10px rgba(111, 233, 255, 0.55);
	}

	.aboutMeta {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-top: 16px;
	}

	.aboutMeta span {
		font-size: 12px;
		color: #d3e7ff;
		border: 1px solid rgba(124, 223, 255, 0.28);
		padding: 6px 10px;
		border-radius: 999px;
		background: rgba(83, 172, 255, 0.08);
	}

	.aboutActions {
		display: flex;
		gap: 10px;
		flex-wrap: wrap;
		margin-top: 18px;
	}

	.aboutActions a {
		display: inline-block;
		padding: 10px 16px;
		border-radius: 999px;
		text-decoration: none;
		border: 1px solid rgba(114, 228, 255, 0.65);
		color: #dcf6ff;
		background: rgba(7, 33, 49, 0.45);
		transition: transform 0.25s ease, background 0.25s ease;
	}

	.aboutActions a:hover {
		transform: translateY(-2px);
		background: rgba(76, 210, 255, 0.16);
	}

	.projects,
	.skills,
	.education,
	.contact {
		padding: 90px 8%;
		position: relative;
		z-index: 2;
	}

	.projects h2,
	.skills h2,
	.education h2,
	.contact h2 {
		margin: 0 0 28px;
		text-align: center;
		font-size: clamp(1.8rem, 4vw, 2.7rem);
		color:rgb(179, 241, 255);
	}

	.projectsLead {
		max-width: 760px;
		margin: -10px auto 28px;
		text-align: center;
		color: white;
	}

	.projectsKicker {
		margin: 0 0 10px;
		text-align: center;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		font-size: 12px;
		color: #89e6ff;
	}

	.skills {
		background:
			radial-gradient(circle at 20% 0%, rgba(115, 236, 255, 0.11), transparent 38%),
			radial-gradient(circle at 80% 100%, rgba(142, 109, 255, 0.1), transparent 36%);
	}

	.skillsHead {
		max-width: 780px;
		margin: 0 auto 30px;
		text-align: center;
	}

	.skillsKicker {
		margin: 0 0 6px;
		font-size: 12px;
		text-transform: uppercase;
		letter-spacing: 0.12em;
		color: white;
	}

	.skillsHead p {
		margin: 0;
		color:rgb(247, 247, 247);
	}

	.skillsGrid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 18px;
	}

	.skillCard {
		--accent:rgb(255, 255, 255);
		--accent-soft: 121, 232, 255;
		padding: 22px 20px;
		border-radius: 18px;
		background: linear-gradient(145deg, rgba(16, 22, 33, 0.95), rgba(10, 13, 22, 0.98));
		border: 1px solid rgba(var(--accent-soft), 0.22);
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03), 0 10px 30px rgba(0, 0, 0, 0.28);
		text-align: center;
		position: relative;
		overflow: hidden;
		transition: border-color 0.25s ease, transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
	}

	.skillCard::before {
		content: '';
		position: absolute;
		inset: 0;
		background:
			radial-gradient(circle at 50% -10%, rgba(var(--accent-soft), 0.2), transparent 56%),
			linear-gradient(150deg, rgba(var(--accent-soft), 0.06), rgba(4, 7, 13, 0.02));
		opacity: 0;
		transition: opacity 0.3s ease;
		pointer-events: none;
	}

	.skillCard:hover {
		transform: translateY(-5px);
		border-color: rgba(var(--accent-soft), 0.62);
		background: linear-gradient(145deg, rgba(var(--accent-soft), 0.16), rgba(10, 13, 22, 0.98));
		box-shadow:
			0 0 0 1px rgba(var(--accent-soft), 0.35),
			0 16px 32px rgba(0, 0, 0, 0.34),
			0 0 28px rgba(var(--accent-soft), 0.2);
	}

	.skillCard:hover::before {
		opacity: 1;
	}

	.skillIcon {
		width: 38px;
		height: 38px;
		display: grid;
		place-items: center;
		margin: 0 auto 14px;
		color: var(--accent);
		line-height: 1;
		filter: drop-shadow(0 0 10px rgba(var(--accent-soft), 0.35));
		position: relative;
		z-index: 1;
	}

	.skillIcon svg {
		width: 50px;
		height: 50px;
		stroke: currentColor;
		fill: none;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.skillCard h3 {
		margin: 0 0 10px;
		font-size: 1.03rem;
		color: #ffffff;
		text-transform: uppercase;
		letter-spacing: 0.03em;
		font-family: 'Poppins', 'Segoe UI', Inter, Arial, sans-serif;
		font-weight: 700;
		text-shadow: 0 0 12px rgba(255, 255, 255, 0.14);
		position: relative;
		z-index: 1;
	}

	.skillCard p {
		margin: 0;
		color: rgba(255, 255, 255, 0.94);
		font-size: 0.95rem;
		line-height: 1.55;
		font-family: 'Poppins', 'Segoe UI', Inter, Arial, sans-serif;
		font-weight: 500;
		text-shadow: 0 0 10px rgba(255, 255, 255, 0.08);
		position: relative;
		z-index: 1;
	}

	.educationHead {
		max-width: 1120px;
		margin: 0 auto 22px;
		position: relative;
		z-index: 2;
	}

	.educationHead p {
		margin: 0 0 8px;
		color:rgb(192, 217, 246);
		letter-spacing: 0.11em;
		font-size: 12px;
		text-transform: uppercase;
		font-weight: 700;
	}

	.educationHead h2 {
		margin: 0;
		text-align: left;
		color:rgb(255, 255, 255);
		font-size: clamp(2rem, 4.6vw, 3.5rem);
	}

	.educationGrid {
		max-width: 1120px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
		position: relative;
		z-index: 2;
	}

	.education {
		overflow: hidden;
	}

	.educationCard {
		border-radius: 18px;
		padding: 28px 24px;
		background: linear-gradient(145deg, rgba(21, 25, 34, 0.92), rgba(13, 17, 27, 0.98));
		border: 1px solid rgba(131, 170, 200, 0.22);
		transition:
			transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
			border-color 0.3s ease,
			box-shadow 0.35s ease,
			background 0.35s ease;
	}

	.educationCard:hover {
		transform: translateY(-6px);
		border-color: rgba(130, 232, 255, 0.5);
		background: linear-gradient(145deg, rgba(31, 40, 55, 0.95), rgba(14, 20, 31, 0.99));
		box-shadow:
			0 14px 28px rgba(0, 0, 0, 0.3),
			0 0 0 1px rgba(108, 217, 255, 0.25),
			0 0 24px rgba(108, 217, 255, 0.12);
	}

	.educationCard span {
		display: block;
		font-size: 13px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #75dfff;
		margin-bottom: 14px;
		font-weight: 700;
	}

	.educationCard h3 {
		margin: 0 0 10px;
		color: #ffffff;
		font-size: clamp(1.4rem, 2.6vw, 2.2rem);
		line-height: 1.2;
	}

	.educationCard p {
		margin: 0;
		color: #b4c6dd;
		font-size: 1.12rem;
	}

	.contact {
		padding-top: 24px;
	}

	.contactWrap {
		max-width: 760px;
		margin: 0 auto;
		padding: clamp(22px, 4vw, 38px);
		border-radius: 24px;
		border: 1px solid rgba(116, 191, 226, 0.2);
		background:
			radial-gradient(circle at 8% 0%, rgba(61, 236, 255, 0.15), transparent 34%),
			radial-gradient(circle at 95% 100%, rgba(126, 109, 255, 0.15), transparent 42%),
			linear-gradient(145deg, rgba(13, 16, 25, 0.95), rgba(8, 10, 18, 0.99));
	}

	.contactWrap h2 {
		margin-bottom: 10px;
		color: #ffffff;
		font-size: clamp(1.75rem, 4.6vw, 3.35rem);
		line-height: 1.1;
		letter-spacing: -0.01em;
	}

	.contactWrap h2 span {
		color: #35deff;
	}

	.contactWrap p {
		max-width: 640px;
		margin: 0 auto 20px;
		text-align: center;
		color: #b9cbe1;
		font-size: 1rem;
	}

	.contactForm {
		display: grid;
		gap: 12px;
	}

	.contactRow {
		display: grid;
		grid-template-columns: 1fr 1fr;
		column-gap: 18px;
		row-gap: 12px;
	}

	.contactForm input,
	.contactForm textarea {
		box-sizing: border-box;
		width: 100%;
		border-radius: 12px;
		border: 1px solid rgba(119, 168, 210, 0.25);
		background: rgba(20, 24, 36, 0.95);
		padding: 13px 15px;
		color: #f0f8ff;
		font-size: 0.96rem;
		outline: none;
		transition: border-color 0.22s ease, box-shadow 0.22s ease;
	}

	.contactForm input:focus,
	.contactForm textarea:focus {
		border-color: rgba(72, 223, 255, 0.8);
		box-shadow: 0 0 0 2px rgba(71, 212, 255, 0.18);
	}

	.contactForm textarea {
		min-height: 132px;
		resize: vertical;
	}

	.contactForm button {
		box-sizing: border-box;
		width: 100%;
		border: 0;
		border-radius: 12px;
		padding: 13px 18px;
		font-size: 1.02rem;
		font-weight: 650;
		color: #041425;
		background: linear-gradient(90deg, #35d8ff, #41dcff);
		cursor: pointer;
		transition: transform 0.2s ease, box-shadow 0.2s ease;
	}

	.contactForm button:hover {
		transform: translateY(-1px);
		box-shadow: 0 10px 24px rgba(53, 216, 255, 0.28);
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 18px;
		max-width: 1100px;
		margin: 0 auto;
	}

	.card {
		padding: 24px;
		border-radius: 16px;
		background: linear-gradient(145deg, rgba(13, 17, 28, 0.92), rgba(8, 10, 18, 0.96));
		border: 1px solid rgba(127, 234, 255, 0.48);
		box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
		position: relative;
		overflow: hidden;
	}

	.projectCard::before {
		content: '';
		position: absolute;
		inset: -1px;
		border-radius: inherit;
		background: conic-gradient(
			from 90deg,
			transparent 0deg,
			transparent 235deg,
			rgba(96, 224, 255, 0.8) 270deg,
			rgba(165, 115, 255, 0.8) 315deg,
			transparent 360deg
		);
		opacity: 0;
		transform: scale(0.985);
		transition: opacity 0.45s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
		z-index: 0;
	}

	.projectCard::after {
		content: '';
		position: absolute;
		inset: 1px;
		border-radius: 14px;
		background: linear-gradient(145deg, rgba(11, 15, 24, 0.94), rgba(7, 10, 18, 0.98));
		z-index: 0;
	}

	.projectCard > * {
		position: relative;
		z-index: 1;
	}

	.projectCard:hover {
		transform: translateY(-8px) scale(1.01);
		box-shadow:
			0 18px 28px rgba(0, 0, 0, 0.44),
			0 0 22px rgba(58, 224, 255, 0.28),
			0 0 30px rgba(62, 255, 176, 0.22);
	}

	.projectCard:hover::before {
		opacity: 1;
		transform: scale(1);
		animation: borderSpin 2.6s linear infinite;
	}

	.projectCard {
		will-change: transform, box-shadow;
		transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease;
	}

	.projectMedia {
		position: relative;
		border-radius: 12px;
		height: 170px;
		overflow: hidden;
		margin-bottom: 14px;
		border: 1px solid rgba(120, 214, 255, 0.25);
		background: linear-gradient(135deg, rgba(16, 27, 44, 0.95), rgba(10, 15, 26, 0.98));
	}

	.projectMedia img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.projectMediaFallback {
		width: 100%;
		height: 100%;
		display: grid;
		place-items: center;
		background:
			radial-gradient(circle at 20% 25%, var(--project-accent), transparent 48%),
			linear-gradient(135deg, rgba(8, 22, 36, 0.92), rgba(11, 14, 26, 0.98));
	}

	.projectMediaFallback span {
		padding: 8px 12px;
		border-radius: 999px;
		border: 1px solid rgba(138, 221, 255, 0.36);
		background: rgba(10, 19, 31, 0.65);
		color: #d8efff;
		font-size: 12px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.projectTop {
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin-bottom: 10px;
	}

	.projectTop h3 {
		margin: 0;
		color: #eaf8ff;
		font-size: 1.18rem;
	}

	.projectTop span {
		color: #8fdfff;
		font-size: 12px;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.projectSummary {
		margin: 0;
		color: #bdcee4;
		line-height: 1.55;
	}

	.projectPoints {
		margin-top: 14px;
		display: grid;
		gap: 8px;
	}

	.projectPoint {
		font-size: 13px;
		color: #d8e7fa;
		padding-left: 16px;
		position: relative;
	}

	.projectPoint::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.56em;
		width: 7px;
		height: 7px;
		border-radius: 999px;
		background: linear-gradient(145deg, #63d8ff, #8df3ff);
		box-shadow: 0 0 10px rgba(119, 230, 255, 0.45);
	}

	@keyframes borderSpin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}

	.card h3 {
		margin: 0 0 10px;
		color: #e8f8ff;
	}

	.card p {
		margin: 0;
		color: #b8c9dd;
	}

	.experience {
		padding: 82px 8% 40px;
		position: relative;
		z-index: 2;
	}

	.experience .revealOnScroll {
		opacity: 1;
		transform: translateY(0);
	}

	.experience::before {
		content: '';
		position: absolute;
		inset: -10% 6% auto;
		height: 260px;
		background:
			radial-gradient(circle at 30% 50%, rgba(96, 224, 255, 0.15), transparent 55%),
			radial-gradient(circle at 70% 40%, rgba(120, 109, 255, 0.14), transparent 58%);
		filter: blur(16px);
		opacity: 0;
		transform: translateY(20px);
		transition: opacity 0.7s ease, transform 0.7s ease;
		pointer-events: none;
	}

	.experience.inView::before {
		opacity: 1;
		transform: translateY(0);
		animation: experienceAura 4.8s ease-in-out infinite;
	}

	.experienceHead {
		max-width: 860px;
		margin: 0 auto 24px;
		text-align: center;
	}

	.experience.playTextFx .experienceHead {
		animation: experienceHeadIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
	}

	.experienceKicker {
		margin: 0;
		color: #8be6ff;
		letter-spacing: 0.12em;
		font-size: 12px;
		text-transform: uppercase;
	}

	.experienceHead h2 {
		margin: 8px 0 12px;
		font-size: clamp(1.8rem, 4vw, 2.6rem);
		color: #9cefff;
	}

	.experience.playTextFx .experienceHead h2 {
		animation: experienceTitleGlow 1.25s ease both;
	}

	.experienceHead p {
		margin: 0;
		color: #d4e6fb;
		max-width: 760px;
		margin-inline: auto;
	}

	.experience.playTextFx .experienceHead p {
		animation: experienceSubIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) 120ms both;
	}

	.experienceCard {
		max-width: 980px;
		margin: 0 auto;
		padding: 24px;
		border-radius: 16px;
		background: linear-gradient(145deg, rgba(12, 18, 30, 0.94), rgba(7, 11, 20, 0.98));
		border: 1px solid rgba(129, 226, 255, 0.24);
		box-shadow: 0 14px 28px rgba(0, 0, 0, 0.36);
	}

	.experience.playTextFx .experienceCard {
		animation: experienceCardIn 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
	}

	.experienceTop {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 12px;
		margin-bottom: 16px;
		flex-wrap: wrap;
	}

	.experienceTop h3 {
		margin: 0;
		font-size: 1.25rem;
		color: #f2fbff;
	}

	.experienceTop p {
		margin: 6px 0 0;
		color: #b9e8ff;
	}

	.experienceTop span {
		font-size: 12px;
		color: #ebf6ff;
		border: 1px solid rgba(134, 226, 255, 0.3);
		background: rgba(78, 186, 255, 0.16);
		border-radius: 999px;
		padding: 6px 10px;
	}

	.experienceList {
		display: grid;
		gap: 9px;
	}

	.experienceList div {
		color: #deecff;
		padding-left: 18px;
		position: relative;
		line-height: 1.5;
		font-weight: 500;
	}

	.experienceItem {
		opacity: 1;
		transform: translateY(0);
	}

	.experience.playTextFx .experienceItem {
		animation: experienceItemIn 0.62s cubic-bezier(0.22, 1, 0.36, 1) both;
		animation-delay: calc(var(--i) * 90ms);
	}

	.experienceList div::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.58em;
		width: 7px;
		height: 7px;
		border-radius: 999px;
		background: linear-gradient(145deg, #67dbff, #8bf5ff);
		box-shadow: 0 0 10px rgba(113, 231, 255, 0.5);
	}

	.revealOnScroll {
		opacity: 0.82;
		transform: translateY(10px);
		transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.revealOnScroll.inView {
		opacity: 1;
		transform: translateY(0);
	}

	@keyframes experienceAura {
		0%, 100% {
			transform: translateY(0) scale(1);
			opacity: 0.78;
		}
		50% {
			transform: translateY(-8px) scale(1.03);
			opacity: 1;
		}
	}

	@keyframes experienceItemIn {
		from {
			opacity: 0.12;
			transform: translateY(14px);
			filter: blur(1.5px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
			filter: blur(0);
		}
	}

	@keyframes experienceHeadIn {
		from {
			opacity: 0;
			transform: translateY(22px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes experienceCardIn {
		from {
			opacity: 0;
			transform: translateY(24px) scale(0.985);
		}
		to {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}

	@keyframes experienceSubIn {
		from {
			opacity: 0;
			transform: translateY(16px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes experienceTitleGlow {
		0% {
			opacity: 0;
			transform: translateY(18px) scale(0.98);
			text-shadow: 0 0 0 rgba(130, 241, 255, 0);
		}
		60% {
			opacity: 1;
			transform: translateY(0) scale(1.01);
			text-shadow: 0 0 20px rgba(130, 241, 255, 0.46);
		}
		100% {
			opacity: 1;
			transform: translateY(0) scale(1);
			text-shadow: 0 0 10px rgba(130, 241, 255, 0.22);
		}
	}

	.contact p {
		text-align: center;
		color: #d2ddf0;
		font-size: 1.1rem;
	}

	@media (max-width: 768px) {
		.topBar {
			top: 10px;
			padding: 8px;
			border-radius: 18px;
		}

		.brandChip {
			display: flex;
			font-size: 11px;
			padding: 4px 6px;
			gap: 6px;
		}

		.brandLogo {
			width: 22px;
			height: 22px;
		}

		.topNav {
			width: 100%;
			overflow-x: auto;
			justify-content: flex-start;
			padding: 2px;
		}

		.topNav a {
			white-space: nowrap;
			font-size: 12px;
			padding: 8px 12px;
		}

		.hero {
			min-height: 560px;
		}

		.heroText {
			top: 47%;
		}

		.btns a {
			width: 100%;
			max-width: 220px;
		}

		.about {
			grid-template-columns: 1fr;
			padding-top: 72px;
		}

		.aboutVisual {
			min-height: 300px;
		}

		.grid {
			grid-template-columns: 1fr;
		}

		.skillsGrid {
			grid-template-columns: 1fr;
		}

		.educationGrid {
			grid-template-columns: 1fr;
		}

		.educationHead h2 {
			font-size: clamp(1.8rem, 8vw, 2.7rem);
		}

		.contactWrap {
			border-radius: 20px;
			padding: 20px 16px;
		}

		.contactWrap h2 {
			font-size: clamp(1.6rem, 10vw, 2.5rem);
			margin-bottom: 12px;
		}

		.contactRow {
			grid-template-columns: 1fr;
		}

		.experienceCard {
			padding: 18px;
		}
	}
</style>