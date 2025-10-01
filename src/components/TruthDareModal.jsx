// import React, { useState } from 'react';
// import axios from 'axios';
// import './Game.css';

// // Backend API configuration
// const API = axios.create({
//   baseURL: 'http://localhost:8080',
// });

// function TruthDareModal({ onClose, onAnswer, currentPlayer }) {
//   const [type, setType] = useState(null);
//   const [challenge, setChallenge] = useState(null);
//   const [writtenResponse, setWrittenResponse] = useState('');
//   const [loading, setLoading] = useState(false);

//   const fetchChallenge = async (challengeType) => {
//     setLoading(true);
//     try {
//       const response = await API.get(`/challenge/${challengeType}`);
//       const data = response.data;
//       setType(challengeType);
//       setChallenge(data);
//       setWrittenResponse('');
//     } catch (error) {
//       console.error('Error fetching challenge:', error);
//       // Fallback to local challenges if backend fails
//       const fallbackChallenges = {
//         truth: [
//           "What is your biggest fear?",
//           "Have you ever lied to your best friend?",
//           "What is your secret talent?",
//           "What is your most embarrassing moment?",
//           "What is the craziest dream you've had?"
//         ],
//         dare: [
//           "Sing a song loudly!",
//           "Do 10 jumping jacks!",
//           "Dance for 30 seconds!",
//           "Do 10 push-ups right now!",
//           "Talk in an accent for the next 3 turns."
//         ]
//       };
//       const challenges = fallbackChallenges[challengeType];
//       const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
//       setType(challengeType);
//       setChallenge({ content: randomChallenge, type: challengeType });
//       setWrittenResponse('');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const submitResponse = async (didIt = false) => {
//     const payload = {
//       playerName: currentPlayer,
//       answer: type === 'dare' ? (didIt ? 'Did it' : 'Skipped') : writtenResponse,
//       challenge: challenge?.id ? { id: challenge.id } : null,
//     };

//     try {
//       await API.post('/challenge/response', payload);
//     } catch (error) {
//       console.warn('Failed to save response to backend:', error);
//       // Continue with local flow even if backend save fails
//     }

//     onAnswer(); // notify parent (Minesweeper)
//     onClose(); // close modal
//   };

//   const handleClose = () => {
//     setType(null);
//     setChallenge(null);
//     setWrittenResponse('');
//     onClose();
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal">
//         {!type ? (
//           <>
//             <h3>{currentPlayer}, choose:</h3>
//             <div className="options">
//               <button 
//                 onClick={() => fetchChallenge('truth')}
//                 disabled={loading}
//                 className="truth"
//               >
//                 {loading ? 'Loading...' : 'Truth'}
//               </button>
//               <button 
//                 onClick={() => fetchChallenge('dare')}
//                 disabled={loading}
//                 className="dare"
//               >
//                 {loading ? 'Loading...' : 'Dare'}
//               </button>
//             </div>
//           </>
//         ) : (
//           <>
//             <h3>{type === 'truth' ? 'Truth' : 'Dare'}</h3>
//             <p>{challenge ? challenge.content : 'Loading challenge...'}</p>

//             {type === 'truth' ? (
//               <>
//                 <textarea
//                   placeholder="Write your answer..."
//                   value={writtenResponse}
//                   onChange={(e) => setWrittenResponse(e.target.value)}
//                   rows="4"
//                   cols="50"
//                 />
//                 <button
//                   onClick={() => submitResponse(false)}
//                   disabled={!writtenResponse.trim()}
//                   className="submit"
//                 >
//                   Submit Answer
//                 </button>
//               </>
//             ) : (
//               <>
//                 <p>Did you do it?</p>
//                 <div className="dare-buttons">
//                   <button onClick={() => submitResponse(true)} className="yes">Yes</button>
//                   <button onClick={() => submitResponse(false)} className="no">No</button>
//                 </div>
//               </>
//             )}
//           </>
//         )}

//         <button onClick={handleClose} className="close-btn">Close</button>
//       </div>
//     </div>
//   );
// }

// export default TruthDareModal;


import React, { useState } from 'react';
import axios from 'axios';
import './Game.css';

// Backend API configuration
const API = axios.create({
  baseURL: 'http://localhost:8080',
});

function TruthDareModal({ onClose, onAnswer, currentPlayer }) {
  const [type, setType] = useState(null);
  const [challenge, setChallenge] = useState(null);
  const [writtenResponse, setWrittenResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoStream, setVideoStream] = useState(null); // webcam state
  const [proofProvided, setProofProvided] = useState(false); // NEW flag

  const fetchChallenge = async (challengeType) => {
    setLoading(true);
    try {
      const response = await API.get(`/challenge/${challengeType}`);
      const data = response.data;
      setType(challengeType);
      setChallenge(data);
      setWrittenResponse('');
    } catch (error) {
      console.error('Error fetching challenge:', error);
      // fallback
      const fallbackChallenges = {
        truth: [
          "What is your biggest fear?",
          "Have you ever lied to your best friend?",
          "What is your secret talent?",
          "What is your most embarrassing moment?",
          "What is the craziest dream you've had?"
        ],
        dare: [
          "Sing a song loudly!",
          "Do 10 jumping jacks!",
          "Dance for 30 seconds!",
          "Do 10 push-ups right now!",
          "Talk in an accent for the next 3 turns."
        ]
      };
      const challenges = fallbackChallenges[challengeType];
      const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
      setType(challengeType);
      setChallenge({ content: randomChallenge, type: challengeType });
      setWrittenResponse('');
    } finally {
      setLoading(false);
    }
  };

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setVideoStream(stream);
      setProofProvided(true); // mark proof started
    } catch (err) {
      alert("Camera access denied!");
    }
  };

  const submitResponse = async (didIt = false) => {
    const payload = {
      playerName: currentPlayer,
      answer: type === 'dare' ? (didIt ? 'Did it' : 'Skipped') : writtenResponse,
      challenge: challenge?.id ? { id: challenge.id } : null,
      proofProvided: proofProvided // send proof flag to backend
    };

    try {
      await API.post('/challenge/response', payload);
    } catch (error) {
      console.warn('Failed to save response to backend:', error);
    }

    // stop video if running
    if (videoStream) {
      videoStream.getTracks().forEach(track => track.stop());
      setVideoStream(null);
    }

    setProofProvided(false);
    onAnswer();
    onClose();
  };

  const handleClose = () => {
    if (videoStream) {
      videoStream.getTracks().forEach(track => track.stop());
      setVideoStream(null);
    }
    setType(null);
    setChallenge(null);
    setWrittenResponse('');
    setProofProvided(false);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        {!type ? (
          <>
            <h3>{currentPlayer}, choose:</h3>
            <div className="options">
              <button 
                onClick={() => fetchChallenge('truth')}
                disabled={loading}
                className="truth"
              >
                {loading ? 'Loading...' : 'Truth'}
              </button>
              <button 
                onClick={() => fetchChallenge('dare')}
                disabled={loading}
                className="dare"
              >
                {loading ? 'Loading...' : 'Dare'}
              </button>
            </div>
          </>
        ) : (
          <>
            <h3>{type === 'truth' ? 'Truth' : 'Dare'}</h3>
            <p>{challenge ? challenge.content : 'Loading challenge...'}</p>

            {type === 'truth' ? (
              <>
                <textarea
                  placeholder="Write your answer..."
                  value={writtenResponse}
                  onChange={(e) => setWrittenResponse(e.target.value)}
                  rows="4"
                  cols="50"
                />
                <button
                  onClick={() => submitResponse(false)}
                  disabled={!writtenResponse.trim()}
                  className="submit"
                >
                  Submit Answer
                </button>
              </>
            ) : (
              <>
                {/* Dare with video proof option */}
                {!videoStream ? (
                  <button onClick={startVideo} className="video-btn">
                    🎥 Start Video Proof
                  </button>
                ) : (
                  <video
                    autoPlay
                    playsInline
                    ref={(video) => {
                      if (video) video.srcObject = videoStream;
                    }}
                    style={{ width: '100%', borderRadius: '8px', marginTop: '10px' }}
                  />
                )}

                <p>Did you do it?</p>
                <div className="dare-buttons">
                  <button onClick={() => submitResponse(true)} className="yes">Yes</button>
                  <button onClick={() => submitResponse(false)} className="no">No</button>
                </div>
              </>
            )}
          </>
        )}

        <button onClick={handleClose} className="close-btn">Close</button>
      </div>
    </div>
  );
}

export default TruthDareModal;
