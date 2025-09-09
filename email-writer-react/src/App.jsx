import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Container, Typography, Box, TextField, FormControl, InputLabel, Select, MenuItem, CircularProgress, Button } from '@mui/material';
 import axios from 'axios';

function App() {
  const [count, setCount] = useState(0)

  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try{
      const response = await axios.post("http://localhost:8080/api/email/generate", {
        emailContent, 
        tone
      });
      setGeneratedReply(typeof response.data=== 'string' ? response.data : JSON.stringify(response.data));

    } catch(error){
      setError('Failed to generate email reply. Please try again later.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{py:4}}>
     <Typography variant='h3' component='h1' gutterBottom>
        Email reply generator
      </Typography>

      <Box sx={{mx: 3}}>
        <TextField 
        fullWidth
        multiline
        rows = {6}
        variant="outlined"
        label = "Original Email Content"
        value={emailContent || ''}
        onChange={(e) => setEmailContent(e.target.value)}
        sx={{mb:2}}>
        </TextField>


          <FormControl fullWidth sx={{mb:2}}>
            <InputLabel> Tone (Optional) </InputLabel>
            <Select
              value={tone || ''}
              label={"Tone (Optional):"}
              onChange={(e) => setTone(e.target.value)}>
                <MenuItem value=""> None</MenuItem>
                <MenuItem value="professional"> Professional</MenuItem>
                <MenuItem value="casual"> Casual</MenuItem>
                <MenuItem value="friendly"> Friendly</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!emailContent || loading}
            fullWidth>
            {loading ? <CircularProgress size={24}/> : "Generate Reply"}
          </Button>



      </Box>

      {error && (
        <Typography color='error' sx={{mb:2}}>
        {error}
      </Typography>

      )}

      {generatedReply && (
        <Box sx = {{mt:3}}>
          <Typography variant= 'h6' gutterBottom>
            Generated Reply:
          </Typography>

          <TextField 
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          //label="Generated Reply"
          value={generatedReply || ''}
          onChange={(e) => setGeneratedReply(e.target.value)}
          inputProps={{ readOnly: true}}
        />

        <Button
         variant="outlined"
         sx={{mt:2}}
         onClick = {() => navigator.clipboard.writeText(generatedReply)}>
          Copy to Clipboard
        </Button>
        </Box>
      )}
      
    {/*
     <div> 
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      */}
    </Container>
  )
}

export default App
