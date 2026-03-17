import React, { useState } from 'react';
import './Sidebar.scss';
import logo from '../assets/Logo/LOGO-Full.png';

const HEADER_DESIGNS = [
	{
		id: 0,
		name: 'Classic',
		render: () => (
			<header className="preview-header classic">
				<div className="logo">Logo</div>
				<nav className="nav"><span>Home</span><span>About</span><span>Contact</span></nav>
			</header>
		)
	},
	{
		id: 1,
		name: 'Centered',
		render: () => (
			<header className="preview-header centered">
				<div className="logo">Logo</div>
				<nav className="nav"><span>Products</span><span>Services</span><span>Blog</span></nav>
			</header>
		)
	},
	{
		id: 2,
		name: 'Minimal',
		render: () => (
			<header className="preview-header minimal">
				<div className="logo">Logo</div>
				<div className="actions"><button>Sign in</button></div>
			</header>
		)
	}
];

const ANNOUNCEMENT_DESIGNS = [
	{ id: 0, name: 'Slim', render: () => <div className="preview-announcement slim">Free shipping on orders over $50</div> },
	{ id: 1, name: 'Bold', render: () => <div className="preview-announcement bold">SALE — up to 50% off!</div> },
	{ id: 2, name: 'Badge', render: () => <div className="preview-announcement badge"><strong>New:</strong> App launched</div> }
];

function Sidebar({
	selectedHeaderDesign,
	setSelectedHeaderDesign,
	selectedAnnouncementDesign,
	setSelectedAnnouncementDesign
}) {
	// local fallbacks if App doesn't provide props
	const [localHeader, setLocalHeader] = useState(0);
	const [localAnnouncement, setLocalAnnouncement] = useState(null);

	const selectedHeader = selectedHeaderDesign ?? localHeader;
	const setSelectedHeader = setSelectedHeaderDesign ?? setLocalHeader;
	const selectedAnnouncement = (selectedAnnouncementDesign === undefined) ? localAnnouncement : selectedAnnouncementDesign;
	const setSelectedAnnouncement = setSelectedAnnouncementDesign ?? setLocalAnnouncement;

	const [openHeader, setOpenHeader] = useState(true);
	const [openAnnouncement, setOpenAnnouncement] = useState(false);
	const [panelOpen, setPanelOpen] = useState(true); // panel collapse for small screens

	const HeaderPreview = HEADER_DESIGNS[selectedHeader]?.render ?? HEADER_DESIGNS[0].render;
	const AnnouncementPreview = selectedAnnouncement !== null ? ANNOUNCEMENT_DESIGNS[selectedAnnouncement].render : null;

	return (
		<div className="Sidebar">
			{/* Left vertical rail */}
			<nav className="rail" aria-label="Primary">
				<button className="rail-btn" title="Dashboard">
					{/* simple SVG icon */}
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor"/></svg>
				</button>

				<button className="rail-btn" title="Search">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6" stroke="currentColor"/><path d="M21 21l-4.3-4.3" stroke="currentColor"/></svg>
				</button>

				<button className="rail-btn" title="Lists">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor"/></svg>
				</button>

				<div className="rail-spacer" />

				<button className="rail-action" title="Theme">
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor"/></svg>
				</button>

				{/* avatar */}
				<div className="rail-avatar" title="Profile">
					<span className="avatar-dot" />
				</div>
			</nav>

			{/* Right panel */}
			<aside className={`panel ${panelOpen ? 'open' : 'closed'}`}>
				<header className="panel-top">
					<div className="brand">
						<img src={logo} alt="Logo" />
					</div>
					<button className="panel-toggle" onClick={() => setPanelOpen(v => !v)} aria-expanded={panelOpen}>
						{panelOpen ? 'Hide' : 'Menu'}
					</button>
				</header>

				<div className="panel-body">
					{/* Controls: header selection */}
					<section className="controls">
						<div className="controls-row">
							<button
								className="controls-title"
								onClick={() => { setOpenHeader(v => !v); setOpenAnnouncement(false); }}
								aria-expanded={openHeader}
							>
								Header
							</button>

							{openHeader && (
								<div className="design-list">
									{HEADER_DESIGNS.map(d => (
										<button
											key={d.id}
											className={`design-item ${selectedHeader === d.id ? 'active' : ''}`}
											onClick={() => setSelectedHeader(d.id)}
										>
											<span className="design-name">{d.name}</span>
										</button>
									))}
									<button className="design-item heading" onClick={() => setOpenAnnouncement(a => !a)}>Announcement Bar</button>

									{openAnnouncement && (
										<div className="nested">
											{ANNOUNCEMENT_DESIGNS.map(a => (
												<button
													key={a.id}
													className={`design-item ${selectedAnnouncement === a.id ? 'active' : ''}`}
													onClick={() => setSelectedAnnouncement(a.id)}
												>
													{a.name}
												</button>
											))}
											<button className={`design-item ${selectedAnnouncement === null ? 'active' : ''}`} onClick={() => setSelectedAnnouncement(null)}>No Announcement</button>
										</div>
									)}
								</div>
							)}
						</div>
					</section>

					{/* Suggestions / chat list (visual only) */}
					<section className="lists">
						<h4 className="list-title">Chat list</h4>
						<ul className="chat-list">
							<li className="chat-item"><span className="dot purple" />UI8 Production <span className="badge">16</span></li>
							<li className="chat-item"><span className="dot blue" />Favorites</li>
							<li className="chat-item"><span className="dot orange" />Archived <span className="badge">128</span></li>
						</ul>
					</section>

					{/* Preview Card (dark rounded) */}
					<section className="preview-card" aria-hidden="false">
						<div className="preview-header">
							{AnnouncementPreview ? AnnouncementPreview() : null}
						</div>
						<div className="preview-body">
							{HeaderPreview()}
						</div>
					</section>

					{/* Profile / Upgrade card */}
					<footer className="panel-footer">
						<div className="profile">
							<div className="avatar-large" />
							<div className="profile-info">
								<div className="name">Tran Mau Tri Tam</div>
								<div className="email">tam@ui8.net</div>
							</div>
							<button className="upgrade">Upgrade to Pro</button>
						</div>

						<div className="theme-toggle">
							<button className="theme-btn">Light</button>
							<button className="theme-btn active">Dark</button>
						</div>
					</footer>
				</div>
			</aside>
		</div>
	);
}

export default Sidebar;