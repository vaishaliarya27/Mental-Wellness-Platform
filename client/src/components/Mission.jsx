import React from 'react'
import { assets } from '../assets/assets'

const Mission = () => {
  return (
    <div> 
      <div
        className="w-full min-h-screen flex flex-col items-center p-10 bg-cover bg-center"
        style={{
          backgroundImage: `url(${assets.sky3})`,
        }}
      >
        <h2 className="text-amber-950 text-center text-5xl font-bold py-6">OUR MISSION</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mt-6">
          {/* Box 1 */}
          <div className="bg-amber-50 shadow-lg rounded-2xl p-6 hover:scale-105 transform transition duration-300">
            <h3 className="text-xl font-semibold text-amber-900 mb-3">🌿 Create a Safe Space</h3>
            <p className="text-amber-800 text-lg">
              To provide a gentle, stigma-free environment where every individual feels heard, valued, and supported in their journey toward mental well-being.
            </p>
          </div>

          {/* Box 2 */}
          <div className="bg-amber-50 shadow-lg rounded-2xl p-6 hover:scale-105 transform transition duration-300">
            <h3 className="text-xl font-semibold text-amber-900 mb-3">✨ Encourage Reflection & Growth</h3>
            <p className="text-amber-800 text-lg">
              To offer mindful tools, daily encouragement, and meaningful connections that help individuals slow down, reflect, and grow at their own pace.
            </p>
          </div>

          {/* Box 3 */}
          <div className="bg-amber-50 shadow-lg rounded-2xl p-6 hover:scale-105 transform transition duration-300">
            <h3 className="text-xl font-semibold text-amber-900 mb-3">🌙 Bring Light in Darkness</h3>
            <p className="text-amber-800 text-lg">
              To remind each person that even in their heaviest moments, they are never alone, and healing is always possible through compassion and presence.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Mission
