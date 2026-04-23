import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Navbar from './components/Navbar';
import LogInteractionScreen from './components/LogInteractionScreen';
import InteractionsList from './components/InteractionsList';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/log-interaction" element={<LogInteractionScreen />} />
            <Route path="/interactions" element={<InteractionsList />} />
          </Routes>
        </main>
      </Provider>
    </div>
  );
}

export default App;
