import '@/styles/loading.css';

function LoadingProgress({ progress }: { progress: number }) {
  return (
    <div className="loading-container">
      <p className="loading-text">로딩 중... ({Math.round(progress)}%)</p>

      <div className="loading-bar">
        <div className="progress" style={{ inlineSize: `${progress}%` }} />
      </div>
    </div>
  );
}

export default LoadingProgress;
