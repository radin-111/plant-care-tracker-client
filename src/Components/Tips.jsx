import React from 'react';
import Foot from './Foot';

const Tips = () => {
    return (
        <div><br />
            <div className='max-w-11/12 mx-auto lg:max-w-8/12 my-10' >
                <h1 className="text-2xl font-bold">🌿 Simple Plant Care Tips</h1><br />
                <ul className="list-disc pl-5 space-y-4 text-base text-gray-700">
                    <li>
                        <strong>Get the light right:</strong> Without sufficient sunlight, plants are unable to photosynthesize and thrive. Too little light will lead to stagnation, while harsh light could cause burns. Proper illumination is key to supporting vibrant growth.
                    </li>
                    <li>
                        <strong>Avoid overwatering:</strong> Yet be wary of allowing the soil to completely dry. Judge moisture levels with your hand to prevent the roots from becoming waterlogged or parched. Striking a balanced approach nourishes verdant foliage.
                    </li>
                    <li>
                        <strong>Use rain water when possible:</strong> When a downpour arises, accept nature's gift by collecting rainfall for your greenery. The pure H<sub>2</sub>O from above surpasses what flows from taps in nourishing plants unadulterated. Those blessed with a backyard can partake this zero-effort, eco-friendly method.
                    </li>
                    <li>
                        <strong>Get them some fresh air:</strong> With openings that permit crossbreezes, plants receive replenishing oxygen while enjoying protection from excessively strong gusts. Good airflow curbs mold and advances robustness.
                    </li>
                    <li>
                        <strong>Prune gently:</strong> Pruning stimulates flowering or fruiting and regulates shape but apply shears judiciously so as not to damage growth points. Remove dead leaves or those showing yellowing at the earliest sign to encourage new growth below.
                    </li>
                    <li>
                        <strong>Check if it's time to repot:</strong> Overly confined roots signal a need for more spacious accommodations to spread without constraint. When peeping from the drainage holes, rehoming in a larger pot allows for roomier anchoring.
                    </li>
                </ul>

            </div>

            
        </div>
    );
};

export default Tips;