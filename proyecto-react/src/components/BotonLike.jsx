function BotonLike() {

const [likes, setLikes] = useState(0);
const darLike = () => {
    setLikes(likes + 1);
};

return (
    <div style = {{ textAlign: 'center', marginTop: '20px'}}>
        <h2>Post: Los frijoles son buenos?</h2>
        <button on Click = {darLike} style = {{fontSize: '20px', padding: '10px' }}>
            Me gusta ({likes})
        </button>
        {likes > 10 && <p>El diavlo!, esto se prendió</p>}
    </div>
    );
}

export default BotonLike;