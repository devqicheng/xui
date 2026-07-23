export default function UIGallery() {
    return (
        <div className="demo-page">
            <Navbar sections={SECTIONS} onSectionClick={handleSectionClick} />
            <div className="demo-main">
                <DemoSidebar
                    activeSection={activeSection}
                    onSectionClick={handleSectionClick}
                />
                <MainContent
                    sectionRefs={sectionRefs}
                    loaded={loaded}
                    visible={visible}
                    observe={observe}
                    onSectionClick={handleSectionClick}
                />
                <DemoToc
                    activeSection={activeSection}
                    onSectionClick={handleSectionClick}
                />
            </div>
        </div>
    );
}