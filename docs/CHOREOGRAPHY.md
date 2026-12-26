# Motion design
Each special move belongs to the control itself, follows the current native state and settles. No infinite idle animations. All state stays readable with reduced motion.
| Control | Trigger | Choreography | Reverse |
|---|---|---|---|
| Blink Switch | Checkbox change | Charge, stretch, impact, settle along the track | Direction changes with checked state |
| Pixel Check Burst | Checkbox change | Tile breaks into check while fragments scatter | Check retracts and tile reassembles |
| Star Seek | Native range input | Sprite tracks slider with trail proportional to actual signed delta | Trail follows opposite movement |
