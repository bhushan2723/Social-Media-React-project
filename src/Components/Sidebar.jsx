const Sidebar = ({ selectedTab, setSelectedTab }) => {
  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark"
      style={{ width: "280px", minHeight: "100vh" }}
    >
      <a className="fs-4 text-white text-decoration-none mb-3">
        Instagram
      </a>

      <hr />

      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <a
            href="#"
            className={`nav-link text-white ${selectedTab === "Home" ? "active" : ""}`}
            onClick={() => setSelectedTab("Home")}
          >
            Home
          </a>
        </li>

        <li className="nav-item">
          <a
            href="#"
            className={`nav-link text-white ${selectedTab === "Create Post" ? "active" : ""}`}
            onClick={() => setSelectedTab("Create Post")}
          >
            Create Post
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
