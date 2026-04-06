import { useEffect, useState } from "react"
import { LocalOffer, AccessTime, MonitorWeight, Pets, Wc, ContentCut, Vaccines,
        LocationOn, Psychology, Description, Home, Healing, Replay, Image,
        Category, Notes } from "@mui/icons-material";
import EditSquareIcon from '@mui/icons-material/EditSquare';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import CustomTooltip from "../components/CustomTooltip";
import AddIcon from '@mui/icons-material/Add';
import { toast } from "react-toastify";
import axios from "../utils/axios"
import DrawIcon from '@mui/icons-material/Draw';
import Chip from "@mui/material/Chip";
import Tooltip from "@mui/material/Tooltip";
import "../styling/adminTable.css"
import CustomSwiper from "../components/CustomSwiper";
import CircularProgress from "@mui/material/CircularProgress";

const AdminAdoption = () => {

    const [categoryAnimals, setCategoryAnimals] = useState([])
    const [activeCategory, setActiveCategory] = useState("heros");
    const [isOpen, setIsOpen] = useState(false)
    const [editingAnimal, setEditingAnimal] = useState({})
    const [newAnimal, setNewAnimal] = useState(false)
    const [loading, setLoading] = useState(false)
    const [arrayInput, setArrayInput] = useState("")
    const [imagesOpen, setImagesOpen] = useState(false)
    const [activeImages, setActiveImages] = useState([])
    const [isOpen2, setIsOpen2] = useState(false)
    const [deletingID, setDeletingId] = useState("")

    const handleDelete = (id) =>{
        setIsOpen2(true)
        setDeletingId(id)
    } 

    const getCategoryAnimals = async (category) => {
        try {
            setLoading(true)
            const response = await axios.get(`/admin/adoption/${category}`)
            // console.log(response.data.data)
            setCategoryAnimals(response.data.data)
        } catch (error) {
            console.log(error)
        }
        finally{ setLoading(false) }
    }

    const handleCategoryClick = (category) => {
        setActiveCategory(category);
        getCategoryAnimals(category);
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target

        setEditingAnimal(prev => ({
            ...prev,
            [name]: type === "number" 
            ? (value === "" ? "" : Number(value)) 
            : value
        }))
    }

    const handleNewAnimal = async (e) => {
        try {
            e.preventDefault();
            // console.log("Entered Function")
            const formData = new FormData();

            Object.keys(editingAnimal).forEach(key => {
                if (key !== "_id" && key !== "imageFiles" && key !== "images") {
                    formData.append(key, JSON.stringify(editingAnimal[key]));
                }
            });

            if (editingAnimal.imageFiles) {
                editingAnimal.imageFiles.forEach(file => {
                    formData.append("images", file);
                });
            }
            // formData.forEach((value, key) => {
            //     console.log(key, value)
            // })

            setLoading(true)
            await axios.post(`/admin/adoption/${activeCategory}/add`, formData);

            getCategoryAnimals(activeCategory);
            toast.success("Animal Added Successfully");

            setIsOpen(false);
            setNewAnimal(false);

        } catch (error) {
            console.log(error);
            toast.error(
                <div>
                    <div>Error Adding Animal!</div>
                    <small>{error.response?.data?.message}</small>
                </div>
            );
        }
        finally{
            setLoading(false)
            setIsOpen(false)
        }
    };

    const handleSaveAnimal = async (e, id) => {
        try {
            e.preventDefault();

            const formData = new FormData();

            Object.keys(editingAnimal).forEach(key => {
                if (key !== "_id" && key !== "imageFiles" && key !== "images") {
                    formData.append(key, JSON.stringify(editingAnimal[key]));
                }
            });

            if (editingAnimal.imageFiles) {
                editingAnimal.imageFiles.forEach(file => {
                    formData.append("images", file);
                });
            }
            // formData.forEach((value, key) => {
            //     console.log(key, value)
            // })
            setLoading(true)
            await axios.put(
                `/admin/adoption/${activeCategory}/edit/${id}`,
                formData
            );
            getCategoryAnimals(activeCategory);
            toast.success("Animal Updated Successfully");
        } catch (error) {
            console.log(error);
            toast.error(
                <div>
                    <div>Error Adding Animal!</div>
                    <small>{error.response?.data?.message}</small>
                </div>);
        }
        finally{ 
            setLoading(false)
            setIsOpen(false);
        }
    };

    const addNewAnimal = () => {
        setIsOpen(true)
        setEditingAnimal({})
        setNewAnimal(true)
    }

    const handleEdit = (animal) => {
        setIsOpen(true)
        setEditingAnimal(animal)
        setNewAnimal(false);
    }

    const deleteAnimal = async () => {
        try {
            setLoading(true)
            await axios.delete(`/admin/adoption/${activeCategory}/${deletingID}`)
            getCategoryAnimals(activeCategory)
            toast.success("Deleted Successfully")
        } catch (error) {
            console.log(error)
            toast.error("Error deleting")
        }
        finally{
            setLoading(false)
            setIsOpen2(false)
        }
    }

    const getNestedValue = (path, obj) =>
        path.split(".").reduce((o, k) => o?.[k], obj);

    const setNestedValue = (path, value) => {
        const keys = path.split(".");

        setEditingAnimal(prev => {
            const updated = { ...prev };
            let current = updated;

            keys.slice(0, -1).forEach(k => {
                current[k] = { ...current[k] };
                current = current[k];
            });

            current[keys[keys.length - 1]] = value;
            return updated;
        });
    };

    const renderBooleanField = (field) => {
        const value = getNestedValue(field.valueKey, editingAnimal);

        return (
            <>
                <div style={{ display: "flex", gap: "20px" }}>
                    <label>
                        <input
                            type="radio" required autoComplete="off"
                            checked={value === true}
                            onChange={() => setNestedValue(field.valueKey, true)}
                        />
                        Yes
                    </label>

                    <label>
                        <input
                            type="radio" required autoComplete="off"
                            checked={value === false}
                            onChange={() => setNestedValue(field.valueKey, false)}
                        />
                        No
                    </label>
                </div>

                {value === true &&
                    field.nested?.map(nested => {
                        const nestedValue = getNestedValue(nested.key, editingAnimal);

                        return (
                            <div key={nested.key}>
                                <label>{nested.label}</label>

                                {nested.type === "textarea" ? (
                                    <textarea
                                        placeholder={`Enter ${nested.label}`}
                                        value={nestedValue || ""} required autoComplete="off"
                                        onChange={(e) =>
                                            setNestedValue(nested.key, e.target.value)
                                        }
                                    />
                                ) : (
                                    <input
                                        type="text" required autoComplete="off"
                                        placeholder={`Enter ${nested.label}`}
                                        value={nestedValue || ""}
                                        onChange={(e) =>
                                            setNestedValue(nested.key, e.target.value)
                                        }
                                    />
                                )}
                            </div>
                        );
                    })}
            </>
        );
    };

    const renderArrayField = (field) => {
        const values = editingAnimal[field.key] || [];

        //function within a function cause if you were to move it outside, 
        //you'd have to pass a lot of parameters
        const addValue = () => {
            if (!arrayInput.trim()) return;

            setEditingAnimal(prev => ({
                ...prev,
                [field.key]: [...values, arrayInput.trim()]
            }));

            setArrayInput("");
        };

        const removeValue = (index) => {
            const updated = [...values];
            updated.splice(index, 1);

            setEditingAnimal(prev => ({
                ...prev,
                [field.key]: updated
            }));
        };

        return (
            <>
                <input
                    type="text"
                    placeholder="Press Enter to add"
                    autoComplete="off"
                    value={arrayInput}
                    onChange={(e) => setArrayInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            addValue();
                        }
                    }}
                />

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "8px" }}>
                    {values.map((item, index) => (
                        <Chip
                            key={index}
                            label={item}
                            onDelete={() => removeValue(index)}
                            size="small"
                        />
                    ))}
                </div>
            </>
        );
    };

    const renderImageField = () => {
        return (
            <>   
                <br></br>
                <input
                    style={{marginTop: "5px"}}
                    type="file"
                    multiple
                    required={newAnimal}
                    onChange={(e) =>
                        setEditingAnimal(prev => ({
                            ...prev,
                            imageFiles: Array.from(e.target.files)
                        }))
                    }
                /><br></br>
                {newAnimal ? <></> : <label><small>Note: Adding new images will remove existing ones.</small></label>}
            </>
        );
    };

    let type = "animal"
    switch(activeCategory)
    {
        case "heros":
        case "cats":
        case "dogs":
        case "rabbits":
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

    const formConfig = {
        animal: [
            { key: "name", label: "Name", type: "text" },
            { key: "age", label: "Age", type: "text" },
            { key: "breed", label: "Breed", type: "text" },
            { key: "sex", label: "Sex", type: "text" },
            { key: "weight", label: "Weight", type: "number" },
            { key: "location", label: "Location", type: "text" },
            { key: "personality", label: "Personality", type: "array" },
            { key: "story", label: "Story", type: "textarea" },
            {
                key: "neutered",
                label: "Neutered",
                type: "boolean",
                valueKey: "neutered"
            },
            {
                key: "vaccination",
                label: "Vaccinated",
                type: "boolean",
                valueKey: "vaccination.vaccinated",
                nested: [
                    { key: "vaccination.clinic", label: "Clinic", type: "text" }
                ]
            },
            {
                key: "fostered",
                label: "Fostered",
                type: "boolean",
                valueKey: "fostered.is_fostered",
                nested: [
                    { key: "fostered.notes", label: "Foster Notes", type: "textarea" }
                ]
            },
            {
                key: "special_needs",
                label: "Special Needs",
                type: "boolean",
                valueKey: "special_needs.has_special_needs",
                nested: [
                    { key: "special_needs.notes", label: "Needs Notes", type: "textarea" }
                ]
            },
            {
                key: "returned",
                label: "Returned",
                type: "boolean",
                valueKey: "returned.was_returned",
                nested: [
                    { key: "returned.reason", label: "Return Reason", type: "textarea" }
                ]
            },
            { key: "images", label: "Images", type: "images" }
        ],

        bird: [
            { key: "name", label: "Name", type: "text" },
            { key: "age", label: "Age", type: "text" },
            { key: "breed", label: "Breed", type: "text" },
            { key: "sex", label: "Sex", type: "text" },
            { key: "location", label: "Location", type: "text" },
            { key: "personality", label: "Personality", type: "array" },
            { key: "story", label: "Story", type: "textarea" },
            { key: "images", label: "Images", type: "images" }
        ],

        fish: [
            { key: "name", label: "Name", type: "text" },
            { key: "age", label: "Age", type: "text" },
            { key: "species", label: "Species", type: "text" },
            { key: "location", label: "Location", type: "text" },
            { key: "personality", label: "Personality", type: "array" },
            { key: "story", label: "Story", type: "textarea" },
            { key: "images", label: "Images", type: "images" }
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

        <td style={{textAlign: "center"}}>
            <CustomTooltip title="View Images">
                <Chip
                    size="small" variant="outlined"
                    label="View" color="info"
                    onClick={() => 
                        {setImagesOpen(true)
                            setActiveImages(data.images)
                        }}
                    />
            </CustomTooltip>
        </td>

        <td style={{textAlign: "center"}}>
            <div className="buttons">
                <CustomTooltip title="Edit Animal">
                    <div className="edit-button" onClick={() => handleEdit(data)}>
                        <EditSquareIcon fontSize="xs"/>Edit
                    </div>
                </CustomTooltip>

                <CustomTooltip title="Delete Animal">
                    <div className="delete-button" onClick={() => handleDelete(data._id)}>
                        <DeleteIcon fontSize="xs"/>Delete
                    </div>
                </CustomTooltip>
            </div>
        </td>

    </tr>
    ));

    useEffect(()=> {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getCategoryAnimals("heros")
    },[])

    return(
    <div>
        <Modal open={isOpen} onClose={() => setIsOpen(false)}>
            <Box className="modal-box" style={{height: "90vh"}}>
                <h1 className="modal-heading">
                    {newAnimal ? `ADD ${activeCategory !== "fish" ? activeCategory.toUpperCase().slice(0,-1) : activeCategory.toUpperCase()}`
                               : `EDIT ${activeCategory !== "fish" ? activeCategory.toUpperCase().slice(0,-1) : activeCategory.toUpperCase()}`}
                </h1>

                <form className="modal-form" onSubmit={ newAnimal ? 
                                                            (e) => handleNewAnimal(e) :
                                                            (e) => handleSaveAnimal(e, editingAnimal._id)
                                                      }>
                {formConfig[type].map(field => (
                    <div key={field.key} style={{marginBottom: "10px"}}>
                        <label>{field.label}</label>

                        {field.type === "images" ? (
                            renderImageField()
                        ) : field.type === "textarea" ? (
                            <textarea
                                style={{height: "100px"}}
                                name={field.key} required autoComplete="off"
                                value={editingAnimal[field.key] || ""}
                                onChange={handleInputChange}
                                placeholder={`Enter Animal's ${field.label}`}
                            />
                        ) : field.type === "boolean" ? (
                                renderBooleanField(field)
                        ) : field.type === "array" ? (
                                renderArrayField(field)
                        ) : (
                            <input
                                type={field.type}
                                placeholder={`Enter ${field.label}`}
                                name={field.key} required autoComplete="off"
                                value={editingAnimal[field.key] || ""}
                                onChange={handleInputChange}
                            />
                        )}
                    </div>
                ))}
                    <div className="buttons">
                        <>
                            <button type="submit" className="save-button">
                                <CheckIcon/>
                                {newAnimal 
                                    ? (loading ? "Adding Animal..." : "Add Animal") 
                                    : (loading ? "Saving Changes..." : "Save Changes")
                                }
                            </button>

                            <div
                                className="cancel-button"
                                onClick={() => {
                                    setIsOpen(false)
                                    setNewAnimal(false)
                                }}
                            >
                                <CloseIcon/>Discard Changes
                            </div>
                        </>
                    </div>
                </form>
            </Box>
        </Modal>
        <Modal open={imagesOpen} onClose={() => setImagesOpen(false)}>
            <Box className="modal-box">
                <CustomSwiper images={activeImages} folder="adoption" subfolder={activeCategory}/>
            </Box>
        </Modal>
        <Modal open={isOpen2}>
            <Box className="modal-box" style={{height: "fit-content"}}>
                <h1 className="modal-heading">DELETE ANIMAL</h1>
                <form className="modal-form">
                    <p>Are you sure? This action cannot be undone.</p>
                </form>
                <div className="buttons">
                    <>
                        <div className="cancel-button" onClick={deleteAnimal}><CheckIcon/>
                        {loading ? "Deleting Animal..." : "Delete Animal"}
                        </div>
                        <div className="save-button" onClick={()=>{setIsOpen2(false)}}><CloseIcon/>Cancel Deletion</div>
                    </>
                </div>
            </Box>
        </Modal>
        <div className="categories">
            <div className={`category ${activeCategory === "heros" ? "active" : ""}`} onClick={() => handleCategoryClick("heros")}><h1>HEROS</h1></div>
            <div className={`category ${activeCategory === "cats" ? "active" : ""}`} onClick={() => handleCategoryClick("cats")}><h1>CATS</h1></div>
            <div className={`category ${activeCategory === "dogs" ? "active" : ""}`} onClick={() => handleCategoryClick("dogs")}><h1>DOGS</h1></div>
            <div className={`category ${activeCategory === "birds" ? "active" : ""}`} onClick={() => handleCategoryClick("birds")}><h1>BIRDS</h1></div>
            <div className={`category ${activeCategory === "rabbits" ? "active" : ""}`} onClick={() => handleCategoryClick("rabbits")}><h1>RABBITS</h1></div>
            <div className={`category ${activeCategory === "fish" ? "active" : ""}`} onClick={() => handleCategoryClick("fish")}><h1>FISH & REPTILES</h1></div>      
            <div className="add_button" onClick={addNewAnimal}>
                <AddIcon/>ADD ANIMAL
            </div>        
        </div>
        {loading ?
        <div className="admin-loading-text">
            <CircularProgress size="30px" color="success"/>
            <p>{`Loading ${activeCategory}...`}</p>
        </div> : 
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
        }
    </div>)
}

export default AdminAdoption