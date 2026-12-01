import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Button } from '@mui/material';

const FullDialog = (props) =>{
    const {onClick, onCancel, open, onClose, content, title, firstButtonTitle, secondButtonTitle} = props

    return(
        <Dialog open={open}>
            <DialogTitle>
                {title}
            </DialogTitle>
            <DialogContent>
                {content}
            </DialogContent>
            <DialogActions>
                <Button onClick={onCancel}>
                    {firstButtonTitle}
                </Button>
                <Button onClick={onClick}>
                    {secondButtonTitle}
                </Button>
            </DialogActions>
        </Dialog>
    )
}
export default FullDialog