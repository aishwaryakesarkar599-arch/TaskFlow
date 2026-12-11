
import React, { useContext, useEffect, useRef, useState } from 'react'
import { TaskContext } from '../context/TaskContext'

function AlarmManager() {
    const { tasks, updateTask } = useContext(TaskContext)

    const [activeAlarm, setActiveAlarm] = useState(null)
    const [soundEnabled, setSoundEnabled] = useState(false)

    const audioContextRef = useRef(null)
    const ringIntervalRef = useRef(null)

    // Play one alarm tone
    const playTone = () => {
        const audioContext = audioContextRef.current

        if (!audioContext || audioContext.state !== 'running') return

        const oscillator = audioContext.createOscillator()
        const gain = audioContext.createGain()

        oscillator.type = 'sine'
        oscillator.frequency.value = 880

        gain.gain.setValueAtTime(0.3, audioContext.currentTime)
        gain.gain.exponentialRampToValueAtTime(
            0.01,
            audioContext.currentTime + 0.5
        )

        oscillator.connect(gain)
        gain.connect(audioContext.destination)

        oscillator.start()
        oscillator.stop(audioContext.currentTime + 0.5)
    }

    // Start repeating alarm sound
    const startRinging = () => {
        if (!soundEnabled || ringIntervalRef.current) return

        playTone()

        ringIntervalRef.current = setInterval(() => {
            playTone()
        }, 1000)
    }

    // Enable sound after user interaction
    const enableSound = async () => {
        try {
            if (!audioContextRef.current) {
                const AudioContextClass =
                    window.AudioContext || window.webkitAudioContext

                if (!AudioContextClass) {
                    alert('Audio is not supported by this browser.')
                    return
                }

                audioContextRef.current = new AudioContextClass()
            }

            await audioContextRef.current.resume()

            setSoundEnabled(true)
        } catch (error) {
            console.error('Could not enable alarm sound:', error)
        }
    }

    // Check whether any task alarm is due
    useEffect(() => {
        const checkAlarms = () => {
            const now = Date.now()

            const dueTask = tasks.find(task => {
    if (!task.alarmDateTime || task.alarmTriggered || task.completed) {
        return false
    }

    const alarmTime = new Date(task.alarmDateTime).getTime()

    return Number.isFinite(alarmTime) && alarmTime <= now
})

            if (dueTask) {
                updateTask({
                    ...dueTask,
                    alarmTriggered: true
                })

                setActiveAlarm(dueTask)

                if ('vibrate' in navigator) {
                    navigator.vibrate([500, 300, 500, 300, 800])
                }
            }
        }

        checkAlarms()

        const interval = setInterval(checkAlarms, 1000)

        return () => clearInterval(interval)
    }, [tasks, updateTask])

    // Start sound when an alarm becomes active
    useEffect(() => {
        if (activeAlarm && soundEnabled) {
            startRinging()
        }

        return () => {
            if (ringIntervalRef.current) {
                clearInterval(ringIntervalRef.current)
                ringIntervalRef.current = null
            }
        }
    }, [activeAlarm, soundEnabled])

    // Stop alarm
    const stopAlarm = () => {
        if (ringIntervalRef.current) {
            clearInterval(ringIntervalRef.current)
            ringIntervalRef.current = null
        }

        if ('vibrate' in navigator) {
            navigator.vibrate(0)
        }

        setActiveAlarm(null)
    }

    return (
        <div className="alarm-manager">

            {!soundEnabled && (
                <button
                    className="enable-alarm-btn"
                    onClick={enableSound}
                >
                    🔔 Enable Alarm Sound
                </button>
            )}

            {activeAlarm && (
                <div className="alarm-popup">
                    <h2>⏰ Task Reminder!</h2>

                    <h3>{activeAlarm.title}</h3>

                    <p>Your scheduled task alarm is ringing.</p>

                    <button onClick={stopAlarm}>
                        Stop Alarm
                    </button>
                </div>
            )}

        </div>
    )
}

export default AlarmManager
