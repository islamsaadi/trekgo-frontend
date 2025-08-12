
import { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material"
import { useNavigate } from "react-router-dom";
import { useTrip } from "../../contexts/TripContext";

const SaveTrip = ({ isDialogOpen, setIsDialogOpen }) => {
    const navigate = useNavigate();
    const {
        saveTrip,
        currentTrip,
        clearCurrentTrip,
    } = useTrip();
    const [saveData, setSaveData] = useState({ name: '', description: '' });

    const handleConfirmSave = async () => {
        if (!saveData.name.trim()) return;

        try {
            const tripData = currentTrip?.data?.trip || currentTrip;
            const toSave = {
                ...tripData,
                name: saveData.name.trim(),
                description: saveData.description.trim()
            };

            await saveTrip(toSave);
            setIsDialogOpen(false);
            setSaveData({ name: '', description: '' });
            clearCurrentTrip();
            navigate('/trip-history');
        } catch {
            /* error shown via context */
        }
    };

    return <Dialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        maxWidth="sm"
        fullWidth
    >
        <DialogTitle sx={{ fontWeight: 'bold' }}>Save Your Trip</DialogTitle>
        <DialogContent>
            <TextField
                autoFocus
                margin="dense"
                label="Trip Name"
                fullWidth
                variant="outlined"
                value={saveData.name}
                onChange={e => setSaveData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Cinque Terre Explorer"
                sx={{ mb: 2 }}
            />
            <TextField
                margin="dense"
                label="Description (Optional)"
                fullWidth
                multiline
                rows={3}
                variant="outlined"
                value={saveData.description}
                onChange={e => setSaveData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Notes about your trip..."
            />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button
                onClick={handleConfirmSave}
                variant="contained"
                disabled={!saveData.name.trim()}
                sx={{ fontWeight: 'bold' }}
            >
                Save Trip
            </Button>
        </DialogActions>
    </Dialog>
}


export default SaveTrip;
