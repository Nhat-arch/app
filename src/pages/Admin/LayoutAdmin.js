useEffect(() => {
    if (!user || user.name !== "admin") {
        navigate("/admin/login", { replace: true, state: { returnTo: location.pathname } });
    }
}, [user, navigate, location]);