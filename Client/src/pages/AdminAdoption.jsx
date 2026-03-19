import { useEffect, useState } from "react"
import { LocalOffer, AccessTime, MonitorWeight, Pets, Wc, ContentCut, Vaccines,
        LocationOn, Psychology, Description, Home, Healing, Replay, Image,
        Category, Notes } from "@mui/icons-material";
import axios from "../utils/axios"
import DrawIcon from '@mui/icons-material/Draw';
import Chip from "@mui/material/Chip";
import Tooltip from "@mui/material/Tooltip";
import "../styling/adminTable.css"

const AdminAdoption = () => {

    const [categoryAnimals, setCategoryAnimals] = useState([])
    const [activeCategory, setActiveCategory] = useState("heros");

    const getCategoryAnimals = async (category) => {
        try {
            const response = await axios.get(`/admin/adoption/${category}`)
            // console.log(response.data.data)
            setCategoryAnimals(response.data.data)
        } catch (error) {
            console.log(error)
        }
    }

    const handleCategoryClick = (category) => {
        setActiveCategory(category);
        getCategoryAnimals(category);
    }

    let type = "animal"
    switch(activeCategory)
    {
        case "heros", "cats", "dogs", "rabbits":
            type = "animal"
            break
        case "birds":
            type = "bird"
            break
        case "fish":
            type = "fish"
            break
    }

    const tableConfig = {

        animal: [
            { key: "name", label: "Name", icon: LocalOffer },
            { key: "age", label: "Age", icon: AccessTime },
            { key: "breed", label: "Breed", icon: Pets },     
            { key: "sex", label: "Sex", icon: Wc },
            { key: "weight", label: "Weight", icon: MonitorWeight },
            { key: "location", label: "Location", icon: LocationOn },
            { key: "personality", label: "Personality", icon: Psychology },
            { key: "story", label: "Story", icon: Description },

            { key: "neutered", label: "Neutered", icon: ContentCut },
            { key: "vaccination.vaccinated", label: "Vaccinated", icon: Vaccines },
            { key: "vaccination.clinic", label: "Clinic", icon: Vaccines },

            { key: "fostered.is_fostered", label: "Fostered", icon: Home },
            { key: "fostered.notes", label: "Foster Notes", icon: Notes },

            { key: "special_needs.has_special_needs", label: "Special Needs", icon: Healing },
            { key: "special_needs.notes", label: "Needs Notes", icon: Notes },

            { key: "returned.was_returned", label: "Returned", icon: Replay },
            { key: "returned.reason", label: "Return Reason", icon: Notes },

            { key: "images", label: "Images", icon: Image }
        ],

        fish: [
            { key: "name", label: "Name", icon: LocalOffer },
            { key: "age", label: "Age", icon: AccessTime },
            { key: "species", label: "Species", icon: Category },
            { key: "location", label: "Location", icon: LocationOn },
            { key: "personality", label: "Personality", icon: Psychology },
            { key: "story", label: "Story", icon: Description },
            { key: "images", label: "Images", icon: Image }
        ],

        bird: [
            { key: "name", label: "Name", icon: LocalOffer },
            { key: "age", label: "Age", icon: AccessTime },
            { key: "breed", label: "Breed", icon: Pets },
            { key: "sex", label: "Sex", icon: Wc },
            { key: "location", label: "Location", icon: LocationOn },
            { key: "personality", label: "Personality", icon: Psychology },
            { key: "story", label: "Story", icon: Description },
            { key: "images", label: "Images", icon: Image }
        ]
    };

    const YesNo = (value) => (
        <Chip
            size="small" variant="outlined"
            label={value ? "Yes" : "No"}
            color={value ? "success" : "default"}
        />
    );

    const rows = categoryAnimals.map(data => (
    <tr key={data._id}>

        <td>{data.name}</td>

        <td>{data.age}</td>

        <td>{data.breed ?? data.species ?? "-"}</td>

        {"sex" in data ? <td>{data.sex}</td> : null}

        {"weight" in data ? <td>{data.weight} kg</td> : null}

        <td>{data.location}</td>

        <td>
        {Array.isArray(data.personality)
            ? data.personality.join(", ")
            : data.personality ?? "-"}
        </td>

        <td>
            <Tooltip
                title={data.story}
                arrow
                slotProps={{
                    tooltip: {
                    sx: {
                        bgcolor: "#fff",
                        color: "#000",
                        border: "1px solid #d1d5db",
                        fontSize: "13px",
                        lineHeight: 1.6,
                        padding: "10px 14px",
                        borderRadius: "10px",
                        maxWidth: 300,
                        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                        whiteSpace: "pre-line"
                    }
                    },
                    arrow: {
                    sx: {
                        color: "#fff",
                        "&::before": {
                        border: "1px solid #d1d5db"
                        }
                    }
                    }
                }}
            >
                <span className="truncate">{data.story}</span>
            </Tooltip>
        </td>

        {"neutered" in data
        ? <td style={{textAlign: "center"}}>{YesNo(data.neutered)}</td>
        : null}

        {"vaccination" in data
        ? <>
            <td style={{textAlign: "center"}}>{YesNo(data.vaccination?.vaccinated)}</td>
            <td>
                {data.vaccination?.vaccinated && data.vaccination?.clinic
                ? data.vaccination.clinic
                : "--"}
            </td>
            </>
        : null}

        {"fostered" in data
        ? <>
            <td style={{textAlign: "center"}}>{YesNo(data.fostered?.is_fostered)}</td>
            <td>
                {data.fostered?.is_fostered && data.fostered?.notes
                ? data.fostered.notes
                : "--"}
            </td>
            </>
        : null}

        {"special_needs" in data
        ? <>
            <td style={{textAlign: "center"}}>{YesNo(data.special_needs?.has_special_needs)}</td>
            <td>
                {data.special_needs?.has_special_needs && data.special_needs?.notes
                ? data.special_needs.notes
                : "--"}
            </td>
            </>
        : null}

        {"returned" in data
        ? <>
            <td style={{textAlign: "center"}}>{YesNo(data.returned?.was_returned)}</td>
            <td>
                {data.returned?.was_returned && data.returned?.reason
                ? data.returned.reason
                : "--"}
            </td>
            </>
        : null}

        {/* <td>{data.images?.length ?? 0}</td> */}

    </tr>
    ));

    useEffect(()=> {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getCategoryAnimals("heros")
    },[])

    return(
    <div>
        <div className="categories">
            <div className={`category ${activeCategory === "heros" ? "active" : ""}`} onClick={() => handleCategoryClick("heros")}><h1>HEROS</h1></div>
            <div className={`category ${activeCategory === "cats" ? "active" : ""}`} onClick={() => handleCategoryClick("cats")}><h1>CATS</h1></div>
            <div className={`category ${activeCategory === "dogs" ? "active" : ""}`} onClick={() => handleCategoryClick("dogs")}><h1>DOGS</h1></div>
            <div className={`category ${activeCategory === "birds" ? "active" : ""}`} onClick={() => handleCategoryClick("birds")}><h1>BIRDS</h1></div>
            <div className={`category ${activeCategory === "rabbits" ? "active" : ""}`} onClick={() => handleCategoryClick("rabbits")}><h1>RABBITS</h1></div>
            <div className={`category ${activeCategory === "fish" ? "active" : ""}`} onClick={() => handleCategoryClick("fish")}><h1>FISH & REPTILES</h1></div>              
        </div>
        <div className="table-wrapper-1">
            <table>
                <tr>
                    {tableConfig[type].map(col => {
                        const Icon = col.icon;
                        return (
                        <th key={col.key}>
                            <div className="th-content">
                            <Icon />
                            {col.label}
                            </div>
                        </th>
                        );
                    })}
                    <th><div className="th-content"><DrawIcon/>Actions</div></th>
                </tr>
                {rows}
            </table>
        </div>
    </div>)
}

export default AdminAdoption