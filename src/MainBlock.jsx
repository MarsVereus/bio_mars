function MainBlock({children}) {
    return (
        <>
        <div className="circle up" />
        <div className="circle down" />
        <div className="circle left" />
        <div className="circle right" />
        <div className="main-block">
            {children}
        </div>
        </>
    );
}

export default MainBlock;
