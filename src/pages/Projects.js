import React, { useEffect, useState } from "react";

const designProjects = [
  {
    id: "d1",
    name: "Range Rover Assembly",
    icon: "⚙️",
    description: "Dynamic CAD assembly simulating the mechanical systems of a Range Rover.",
    details: "Built a visually detailed and mechanically accurate 3D assembly with over 14 parts. Presented through animated exploded views and rendered visuals to demonstrate mechanical interaction and assembly workflow.",
    tags: ["SolidWorks", "CAD", "Mechanical Design"],
    date: "2024-03-15",
    images: ["/icons/designprojects-page/rangerover.png"],
  },
  {
    id: "d2",
    name: "Kettle Solidworks Part",
    icon: "🔧",
    description: "Parametric 3D model of a household kettle.",
    details: "Designed a consumer kettle with sleek contours and intuitive usability. Focused on ergonomic comfort, sustainability, and efficient assembly. Modeled all components parametrically in SolidWorks and validated durability",
    tags: ["SolidWorks", "Product Design", "Engineering"],
    date: "2024-02-10",
    images: ["/icons/designprojects-page/kettle.png"],
  },
  {
    id: "d4",
    name: "Kitchen Nova",
    icon: "🏗️",
    description: "Full-stack kitchen management web app built with React and MongoDB.",
    details: "Developed a responsive web platform for organizing recipes, tracking ingredients, and managing kitchen tasks. Designed the interface in Figma with a focus on intuitive navigation and modern visuals. Integrated a MongoDB database for scalable data storage and implemented dynamic front-end interactions with React and RESTful APIs.",
    tags: ["React", "MongoDB", "Figma", "Full-Stack Development", "UI/UX Design"],
    date: "2023-12-08",
    images: ["/icons/designprojects-page/kitchennova1.png"],
  },
  {
    id: "d5",
    name: "ChuteDry Pro",
    icon: "🧺",
    description: "Smart washer–dryer control interface concept designed in Figma.",
    details: "Developed a connected appliance interface concept for efficient laundry management. Designed a modern mobile UI in Figma with intuitive controls for wash and dry cycles, real-time status tracking, and quick actions. Focused on enhancing user convenience, reducing interaction friction, and integrating IoT-inspired automation for next-gen home appliances.",
    tags: ["Figma", "UI/UX Design", "Product Design", "Smart Home", "IoT"],
    date: "2024-03-22",
    images: ["/icons/designprojects-page/ChuteDryPro.png"],
  },
];

// Only these repos (by exact GitHub repo name) are shown in the Code Projects
// tab. Add/remove/reorder names here to control what appears — the list
// order is the display order.
const FEATURED_REPOS = [
  "suhanis-website-",
  "ELDA",
  "KitchenNova",
  "Cloakify",
  "mini-flight-simulator",
  "Just-Relax",
  "compatibility-calculator",
  "safesurf",
  "personal-assistant",
];

// Language color mapping
const getLanguageColor = (language) => {
  const colors = {
    JavaScript: "#f1e05a",
    Python: "#3572A5",
    Java: "#b07219",
    TypeScript: "#2b7489",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Ruby: "#701516",
    Go: "#00ADD8",
    Rust: "#dea584",
    PHP: "#4F5D95",
  };
  return colors[language] || "#808080";
};

export default function Projects() {
  const [activeTab, setActiveTab] = useState("code");
  const [viewMode, setViewMode] = useState("list");
  const [selectedProject, setSelectedProject] = useState(null);
  const [repos, setRepos] = useState([]);
  const [reposLoading, setReposLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.github.com/users/suhanisurya17/repos?sort=updated&per_page=100")
      .then((res) => res.json())
      .then((data) => {
        setRepos(Array.isArray(data) ? data : []);
        setReposLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching repos:", err);
        setReposLoading(false);
      });
  }, []);

  const codeProjects = FEATURED_REPOS.map((repoName) =>
    repos.find((repo) => repo.name.toLowerCase() === repoName.toLowerCase())
  )
    .filter(Boolean)
    .map((repo) => ({
      id: `r${repo.id}`,
      name: repo.name,
      icon: "📦",
      description: repo.description || "No description provided.",
      details: `Primary language: ${repo.language || "N/A"}. Last updated ${new Date(repo.updated_at).toLocaleDateString()}, created ${new Date(repo.created_at).toLocaleDateString()}.`,
      tags: repo.language ? [repo.language] : [],
      date: repo.updated_at,
      images: [],
      link: repo.html_url,
      homepage: repo.homepage,
    }));

  const projects = activeTab === "code" ? codeProjects : designProjects;

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedProject(null);
  };

  const handleProjectClick = (project) => {
    if (selectedProject?.id === project.id) {
      setSelectedProject(null);
    } else {
      setSelectedProject(project);
    }
  };

  const handleProjectDoubleClick = (project) => {
    setSelectedProject(project);
  };

  return (
    <div style={containerStyle}>
      <div style={tabBarStyle}>
        <button
          style={activeTab === "code" ? activeTabButtonStyle : tabButtonStyle}
          onClick={() => handleTabChange("code")}
        >
          💻 Code Projects
        </button>
        <button
          style={activeTab === "design" ? activeTabButtonStyle : tabButtonStyle}
          onClick={() => handleTabChange("design")}
        >
          🎨 Design Projects
        </button>
      </div>

      <div style={toolbarStyle}>
        <button
          style={toolbarButtonStyle}
          onClick={() => setViewMode(viewMode === "list" ? "icons" : "list")}
        >
          {viewMode === "list" ? "🔲 Icons" : "📋 List"}
        </button>
        <div style={addressBarStyle}>
          <span style={{ marginRight: "8px" }}>📍</span>
          <span>My Computer \ Projects \ {activeTab === "code" ? "Code" : "Design"}</span>
        </div>
      </div>

      <div style={mainContentStyle}>
        <div style={fileExplorerStyle}>
          <div style={explorerHeaderStyle}>
            <span>Name</span>
            <span>Type</span>
            <span>Date Modified</span>
          </div>

          {activeTab === "code" && reposLoading ? (
            <div style={emptyStateStyle}>⏳ Fetching from GitHub...</div>
          ) : activeTab === "code" && !projects.length ? (
            <div style={emptyStateStyle}>⚠️ No public repos found</div>
          ) : viewMode === "list" ? (
            <div style={listViewStyle}>
              {projects.map((project) => (
                <div
                  key={project.id}
                  style={{
                    ...fileItemStyle,
                    backgroundColor: selectedProject?.id === project.id ? "#000080" : "white",
                    color: selectedProject?.id === project.id ? "white" : "black",
                  }}
                  onClick={() => handleProjectClick(project)}
                  onDoubleClick={() => handleProjectDoubleClick(project)}
                >
                  <div style={fileNameCellStyle}>
                    <span style={{ fontSize: "16px", marginRight: "8px" }}>{project.icon}</span>
                    <span>{project.name}</span>
                  </div>
                  <div style={fileTypeCellStyle}>
                    {activeTab === "code" ? (
                      <>
                        {project.tags[0] && (
                          <span style={languageDotStyle(project.tags[0])}></span>
                        )}
                        {project.tags[0] || "Repository"}
                      </>
                    ) : (
                      "Design Project"
                    )}
                  </div>
                  <div style={fileDateCellStyle}>{new Date(project.date).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={iconViewStyle}>
              {projects.map((project) => (
                <div
                  key={project.id}
                  style={{
                    ...iconItemStyle,
                    backgroundColor: selectedProject?.id === project.id ? "#000080" : "transparent",
                    color: selectedProject?.id === project.id ? "white" : "black",
                  }}
                  onClick={() => handleProjectClick(project)}
                  onDoubleClick={() => handleProjectDoubleClick(project)}
                >
                  <div style={iconLargeStyle}>{project.icon}</div>
                  <div style={iconLabelStyle}>{project.name}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedProject && (
          <div style={detailsPanelStyle}>
            <div style={detailsHeaderStyle}>
              <span style={{ fontSize: "20px", marginRight: "8px" }}>{selectedProject.icon}</span>
              <span style={{ fontWeight: "bold", fontSize: "12px" }}>{selectedProject.name}</span>
            </div>

            <div style={detailsContentStyle}>
              <div style={detailsSectionStyle}>
                <div style={detailsLabelStyle}>Description:</div>
                <div style={detailsValueStyle}>{selectedProject.description}</div>
              </div>

              <div style={detailsSectionStyle}>
                <div style={detailsLabelStyle}>Details:</div>
                <div style={detailsValueStyle}>{selectedProject.details}</div>
              </div>

              {selectedProject.tags.length > 0 && (
                <div style={detailsSectionStyle}>
                  <div style={detailsLabelStyle}>Tags:</div>
                  <div style={tagsContainerStyle}>
                    {selectedProject.tags.map((tag, index) => (
                      <span key={index} style={tagStyle}>{tag}</span>
                    ))}
                  </div>
                </div>
              )}

              <div style={detailsSectionStyle}>
                <div style={detailsLabelStyle}>Date:</div>
                <div style={detailsValueStyle}>{new Date(selectedProject.date).toLocaleDateString()}</div>
              </div>

              {selectedProject.images && selectedProject.images.length > 0 && (
                <div style={previewSectionStyle}>
                  <div style={detailsLabelStyle}>Preview:</div>
                  <div style={previewImageContainerStyle}>
                    {selectedProject.images.map((media, index) => {
                      const isVideo = media.endsWith('.mp4') || media.endsWith('.webm') || media.endsWith('.mov');
                      return isVideo ? (
                        <video key={index} controls style={previewImageStyle}>
                          <source src={media} type={`video/${media.split('.').pop()}`} />
                          Your browser does not support the video tag.
                        </video>
                      ) : (
                        <img
                          key={index}
                          src={media}
                          alt={`${selectedProject.name} preview ${index + 1}`}
                          style={previewImageStyle}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedProject.homepage && (
                <div style={detailsSectionStyle}>
                  <div style={detailsLabelStyle}>Website:</div>
                  <a href={selectedProject.homepage} target="_blank" rel="noopener noreferrer" style={homepageLinkStyle}>
                    🔗 Visit
                  </a>
                </div>
              )}

              {selectedProject.link ? (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={openButtonStyle}
                >
                  View on GitHub →
                </a>
              ) : (
                <button style={openButtonStyle}>Open Project</button>
              )}
            </div>
          </div>
        )}
      </div>

      <div style={statusBarStyle}>
        <span>{projects.length} object(s)</span>
        {selectedProject && <span style={{ marginLeft: "20px" }}>1 object(s) selected</span>}
      </div>
    </div>
  );
}

const containerStyle = {
  fontFamily: "MS Sans Serif, sans-serif",
  fontSize: "11px",
  backgroundColor: "#C0C0C0",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
};

const tabBarStyle = {
  display: "flex",
  gap: "2px",
  padding: "4px 4px 0 4px",
  backgroundColor: "#C0C0C0",
};

const tabButtonStyle = {
  padding: "4px 12px",
  border: "2px outset #C0C0C0",
  backgroundColor: "#C0C0C0",
  cursor: "pointer",
  fontFamily: "MS Sans Serif, sans-serif",
  fontSize: "11px",
  borderBottom: "none",
  position: "relative",
  top: "2px",
};

const activeTabButtonStyle = {
  ...tabButtonStyle,
  backgroundColor: "white",
  fontWeight: "bold",
  border: "2px outset #C0C0C0",
  borderBottom: "2px solid white",
  top: "0px",
  zIndex: 1,
};

const toolbarStyle = {
  backgroundColor: "#C0C0C0",
  borderBottom: "2px groove #808080",
  padding: "4px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

const toolbarButtonStyle = {
  padding: "4px 8px",
  border: "2px outset #C0C0C0",
  backgroundColor: "#C0C0C0",
  cursor: "pointer",
  fontFamily: "MS Sans Serif, sans-serif",
  fontSize: "10px",
  fontWeight: "bold",
};

const addressBarStyle = {
  flex: 1,
  padding: "4px 8px",
  backgroundColor: "white",
  border: "2px inset #C0C0C0",
  fontSize: "11px",
  display: "flex",
  alignItems: "center",
};

const mainContentStyle = {
  flex: 1,
  display: "flex",
  overflow: "hidden",
  backgroundColor: "white",
  margin: "2px",
  border: "2px inset #C0C0C0",
};

const fileExplorerStyle = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  borderRight: "2px solid #808080",
  overflow: "auto",
};

const explorerHeaderStyle = {
  display: "grid",
  gridTemplateColumns: "2fr 1fr 1fr",
  padding: "4px 8px",
  backgroundColor: "#C0C0C0",
  borderBottom: "2px groove #808080",
  fontWeight: "bold",
  fontSize: "11px",
};

const listViewStyle = {
  flex: 1,
  overflow: "auto",
};

const emptyStateStyle = {
  padding: "20px",
  textAlign: "center",
  fontSize: "11px",
  color: "#666",
};

const fileItemStyle = {
  display: "grid",
  gridTemplateColumns: "2fr 1fr 1fr",
  padding: "4px 8px",
  cursor: "pointer",
  borderBottom: "1px solid #E0E0E0",
  alignItems: "center",
};

const fileNameCellStyle = {
  display: "flex",
  alignItems: "center",
};

const fileTypeCellStyle = {
  fontSize: "10px",
  display: "flex",
  alignItems: "center",
  gap: "4px",
};

const fileDateCellStyle = {
  fontSize: "10px",
};

const iconViewStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(80px, 1fr))",
  gap: "16px",
  padding: "16px",
  overflow: "auto",
};

const iconItemStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "8px",
  cursor: "pointer",
  textAlign: "center",
  borderRadius: "2px",
};

const iconLargeStyle = {
  fontSize: "32px",
  marginBottom: "4px",
};

const iconLabelStyle = {
  fontSize: "10px",
  wordBreak: "break-word",
};

const languageDotStyle = (language) => ({
  display: "inline-block",
  width: "8px",
  height: "8px",
  borderRadius: "50%",
  backgroundColor: getLanguageColor(language),
});

const detailsPanelStyle = {
  width: "300px",
  backgroundColor: "#C0C0C0",
  padding: "8px",
  overflow: "auto",
  display: "flex",
  flexDirection: "column",
};

const detailsHeaderStyle = {
  padding: "8px",
  backgroundColor: "white",
  border: "2px inset #C0C0C0",
  marginBottom: "8px",
  display: "flex",
  alignItems: "center",
};

const detailsContentStyle = {
  flex: 1,
  overflow: "auto",
};

const detailsSectionStyle = {
  marginBottom: "12px",
  padding: "8px",
  backgroundColor: "white",
  border: "2px inset #C0C0C0",
};

const detailsLabelStyle = {
  fontWeight: "bold",
  marginBottom: "4px",
  color: "#000080",
};

const detailsValueStyle = {
  fontSize: "10px",
  lineHeight: "1.4",
};

const tagsContainerStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "4px",
  marginTop: "4px",
};

const tagStyle = {
  padding: "2px 6px",
  backgroundColor: "#000080",
  color: "white",
  fontSize: "9px",
  border: "1px outset #C0C0C0",
};

const previewSectionStyle = {
  marginBottom: "12px",
  padding: "8px",
  backgroundColor: "white",
  border: "2px inset #C0C0C0",
};

const previewImageContainerStyle = {
  marginTop: "8px",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const previewImageStyle = {
  width: "100%",
  height: "auto",
  border: "1px solid #808080",
};

const homepageLinkStyle = {
  color: "#000080",
  textDecoration: "underline",
};

const openButtonStyle = {
  display: "block",
  width: "100%",
  padding: "6px",
  border: "2px outset #C0C0C0",
  backgroundColor: "#C0C0C0",
  cursor: "pointer",
  fontFamily: "MS Sans Serif, sans-serif",
  fontSize: "11px",
  fontWeight: "bold",
  marginTop: "8px",
  textAlign: "center",
  color: "black",
  textDecoration: "none",
  boxSizing: "border-box",
};

const statusBarStyle = {
  padding: "4px 8px",
  backgroundColor: "#C0C0C0",
  borderTop: "2px groove #808080",
  fontSize: "10px",
  display: "flex",
  alignItems: "center",
};
