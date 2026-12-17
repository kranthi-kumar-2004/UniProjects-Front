import { useEffect } from "react";
import { useParams } from "react-router-dom";

import Projects from "./Projects";

function CategoryProjects() {
    const { category } = useParams();

    useEffect(() => {
        document.title = `${category} Projects | UniProjects`;
    }, [category]);

    return (
        <Projects
            key={category}
            initialCategory={category}
        />
    );
}

export default CategoryProjects;