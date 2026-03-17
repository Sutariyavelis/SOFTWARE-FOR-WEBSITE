import { useState } from 'react';
import Sidebar from './Sidebar/Sidebar.jsx';
import './App.scss';
import Preview from './components/Preview/Preview.jsx';

function App() {
  // lifted state so Sidebar and Preview share selection
  const [selectedHeaderDesign, setSelectedHeaderDesign] = useState(0);
  const [selectedAnnouncementDesign, setSelectedAnnouncementDesign] = useState(null);

  return (
    <div className="app app-responsive">
      <Sidebar
        selectedHeaderDesign={selectedHeaderDesign}
        setSelectedHeaderDesign={setSelectedHeaderDesign}
        selectedAnnouncementDesign={selectedAnnouncementDesign}
        setSelectedAnnouncementDesign={setSelectedAnnouncementDesign}
      />

      <main className="app-main">
        <div className="preview-area">
          <Preview
            selectedHeader={selectedHeaderDesign}
            selectedAnnouncement={selectedAnnouncementDesign}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
