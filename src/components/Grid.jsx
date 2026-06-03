import { useState, useEffect } from 'react';
import { workoutProgram as training_plan } from "../utils/index.js"
import WorkoutCard from "./WorkoutCard.jsx";

export default function Grid() {

    const [selectedWorkout, setSelectedWorkout] = useState(null);
    const [savedWorkouts, setSavedWorkouts] = useState(null);

    const completedWorkouts = Object.keys(savedWorkouts || {}).filter((val) => {
        const entry = savedWorkouts[val];
        return entry.isComplete;
    });

    function handleSave(index, data) {
        // save to local storage and modity the saved workouts state
        const newWorkouts = {
            ...savedWorkouts,
            [index]: {
                ...data,
                isComplete: !!data.isComplete || !!savedWorkouts?.[index]?.isComplete 
                // if isComplete is undefined then make it false
            }
        }
        setSavedWorkouts(newWorkouts);
        localStorage.setItem('brogram', JSON.stringify(newWorkouts));
        setSelectedWorkout(null);
    }

    function handleComplete(index, data) {
        // complete a workout
        const newWorkout = { ...data }
        newWorkout.isComplete = true;
        handleSave(index, newWorkout);
    }

    useEffect(() => {
        if (!localStorage) { return }
        let savedData = {}
        if (localStorage.getItem('brogram')) {
            savedData = JSON.parse(localStorage.getItem('brogram'));
        }
        setSavedWorkouts(savedData);
    }, [])

    return (
        // use div not fragment here because it's a container of the each card
        <div className="training-plan-grid">
            {Object.keys(training_plan).map((workout, workoutIndex) => {
                const isLocked = workoutIndex === 0 ? false : 
                !completedWorkouts.includes(`${workoutIndex - 1}`)

                const type = workoutIndex % 3 === 0 ? "Push" 
                    : workoutIndex % 3 === 1 ? "Pull" : "Legs"

                const trainingPlan = training_plan[workoutIndex];
                const dayNum = ((workoutIndex / 8) <= 1) ? '0' + (workoutIndex + 1) : workoutIndex + 1;
                const icon = workoutIndex % 3 === 0 ? 
                    <i className="fa-solid fa-dumbbell"></i> : 
                        workoutIndex % 3 == 1 ?
                            <i className="fa-solid fa-weight-hanging"></i> :
                                <i className="fa-solid fa-bolt"></i>
                
                if (workoutIndex === selectedWorkout) {
                    return (
                        <WorkoutCard 
                            key={workoutIndex} 
                            trainingPlan={trainingPlan} 
                            type={type}
                            workoutIndex={workoutIndex}
                            dayNum={dayNum}
                            icon={icon}
                            handleSave={handleSave}
                            handleComplete={handleComplete}
                            savedWeights={savedWorkouts?.[workoutIndex]?.weights}
                        />
                    )
                };

                return (
                    <button onClick={() => {
                        if (isLocked) { return }
                        setSelectedWorkout(workoutIndex);
                    }} key={workoutIndex} className={'card plan-card ' + (isLocked ? 'inactive' : '')}>
                        <div className="plan-card-header">
                            <p>Day {dayNum}</p>
                        </div>
                        {isLocked ? (
                            <i className="fa-solid fa-lock"></i>
                        ) : icon}
                        <div className="plan-card-header">
                            <h4><b>{type}</b></h4>
                        </div>
                    </button>
                )
            })}
        </div>
    )
}