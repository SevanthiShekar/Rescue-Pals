import Tooltip from '@mui/material/Tooltip';

const CustomTooltip = ({title, children}) => {
        return (
            <Tooltip
                title={title}
                arrow
                placement="top"
                slotProps={{
                    tooltip: {
                        sx: {
                            bgcolor: "#fff",
                            color: "#000",
                            border: "1px solid #d1d5db",
                            fontSize: "12px",
                            lineHeight: 1.6,
                            padding: "5px 10px",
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
                {children}
            </Tooltip>
        )
    }

export default CustomTooltip