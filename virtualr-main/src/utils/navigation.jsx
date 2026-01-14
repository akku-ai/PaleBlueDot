export const handleProductClick = (navigate, userName, path, hash) => {
    if (!userName) {
      navigate("/login"); // Redirect to login if not logged in
    } else {
      navigate(path); // Navigate to the services page
  
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100); // Small delay to allow page rendering
    }
  };