import React, { useRef, useEffect, useState } from 'react';
import { Game, UserProfile } from '../types';
import { X, Play, RotateCcw, Trophy, Zap, ShieldAlert, Award } from 'lucide-react';

interface PlayableGameModalProps {
  game: Game | null;
  onClose: () => void;
  onAddXp: (xpAmount: number) => void;
}

export const PlayableGameModal: React.FC<PlayableGameModalProps> = ({ game, onClose, onAddXp }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);

  const gameTitle = game ? game.title : 'Cybernetic Fury: Arcade Edition';

  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let currentScore = 0;
    let playerHp = 100;

    // Game state
    const player = {
      x: canvas.width / 2 - 20,
      y: canvas.height - 60,
      w: 40,
      h: 40,
      speed: 6,
      dx: 0
    };

    let bullets: { x: number; y: number; w: number; h: number; dy: number }[] = [];
    let enemies: { x: number; y: number; w: number; h: number; dy: number; hp: number; maxHp: number }[] = [];
    let particles: { x: number; y: number; dx: number; dy: number; size: number; color: string; alpha: number }[] = [];

    let lastEnemySpawn = 0;

    // Controls
    const keys: { [key: string]: boolean } = {};

    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key] = true;
      if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        // Fire bullet
        bullets.push({
          x: player.x + player.w / 2 - 3,
          y: player.y,
          w: 6,
          h: 14,
          dy: -10
        });
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const spawnParticle = (x: number, y: number, color = '#e60000') => {
      for (let i = 0; i < 8; i++) {
        particles.push({
          x,
          y,
          dx: (Math.random() - 0.5) * 6,
          dy: (Math.random() - 0.5) * 6,
          size: Math.random() * 4 + 2,
          color,
          alpha: 1
        });
      }
    };

    const loop = (timestamp: number) => {
      ctx.fillStyle = '#0e0e0e';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Grid / Stars Background Effect
      ctx.strokeStyle = 'rgba(230, 0, 0, 0.1)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Handle Player Input
      if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
        player.x = Math.max(10, player.x - player.speed);
      }
      if (keys['ArrowRight'] || keys['d'] || keys['D']) {
        player.x = Math.min(canvas.width - player.w - 10, player.x + player.speed);
      }

      // Spawn Enemies
      if (timestamp - lastEnemySpawn > 900) {
        lastEnemySpawn = timestamp;
        enemies.push({
          x: Math.random() * (canvas.width - 40) + 10,
          y: -40,
          w: 36,
          h: 36,
          dy: Math.random() * 2 + 2,
          hp: 2,
          maxHp: 2
        });
      }

      // Draw Player Fighter Ship
      ctx.fillStyle = '#e60000';
      ctx.beginPath();
      ctx.moveTo(player.x + player.w / 2, player.y);
      ctx.lineTo(player.x + player.w, player.y + player.h);
      ctx.lineTo(player.x + player.w / 2, player.y + player.h - 10);
      ctx.lineTo(player.x, player.y + player.h);
      ctx.closePath();
      ctx.fill();
      ctx.shadowColor = '#e60000';
      ctx.shadowBlur = 10;

      // Update & Draw Bullets
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ff4d4d';
      bullets.forEach((b, bIdx) => {
        b.y += b.dy;
        ctx.fillRect(b.x, b.y, b.w, b.h);

        // Remove offscreen
        if (b.y < -20) {
          bullets.splice(bIdx, 1);
        }
      });

      // Update & Draw Enemies
      enemies.forEach((e, eIdx) => {
        e.y += e.dy;

        // Draw Enemy Drone
        ctx.fillStyle = '#ffb4ab';
        ctx.fillRect(e.x, e.y, e.w, e.h);
        ctx.strokeStyle = '#e60000';
        ctx.strokeRect(e.x, e.y, e.w, e.h);

        // Check collision with Player
        if (
          e.x < player.x + player.w &&
          e.x + e.w > player.x &&
          e.y < player.y + player.h &&
          e.y + e.h > player.y
        ) {
          spawnParticle(player.x + player.w / 2, player.y + player.h / 2, '#ffb4ab');
          playerHp -= 25;
          enemies.splice(eIdx, 1);
          if (playerHp <= 0) {
            setGameOver(true);
            const xpGained = currentScore + 150;
            setEarnedXp(xpGained);
            onAddXp(xpGained);
          }
        }

        // Check collision with Bullets
        bullets.forEach((b, bIdx) => {
          if (
            b.x < e.x + e.w &&
            b.x + b.w > e.x &&
            b.y < e.y + e.h &&
            b.y + b.h > e.y
          ) {
            e.hp -= 1;
            spawnParticle(b.x, b.y, '#ff4d4d');
            bullets.splice(bIdx, 1);

            if (e.hp <= 0) {
              spawnParticle(e.x + e.w / 2, e.y + e.h / 2, '#e60000');
              enemies.splice(eIdx, 1);
              currentScore += 100;
              setScore(currentScore);
            }
          }
        });

        // Offscreen enemy
        if (e.y > canvas.height + 20) {
          enemies.splice(eIdx, 1);
        }
      });

      // Draw Particles
      particles.forEach((p, pIdx) => {
        p.x += p.dx;
        p.y += p.dy;
        p.alpha -= 0.03;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillRect(p.x, p.y, p.size, p.size);
        ctx.globalAlpha = 1;

        if (p.alpha <= 0) {
          particles.splice(pIdx, 1);
        }
      });

      // Draw HUD (Health Bar & Score)
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px Anybody, sans-serif';
      ctx.fillText(`SCORE: ${currentScore}`, 15, 30);
      ctx.fillText(`HP: ${playerHp}%`, 15, 50);

      if (!gameOver) {
        animationFrameId = requestAnimationFrame(loop);
      }
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameStarted, gameOver]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg">
      <div className="relative w-full max-w-2xl bg-[#1b1b1c] border border-[#e60000]/60 rounded-lg shadow-2xl p-6 flex flex-col items-center">
        
        {/* Close Modal Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-[#131313] hover:bg-[#e60000] text-white rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-headline text-2xl font-bold text-white uppercase tracking-wider mb-1 flex items-center gap-2">
          <Zap className="w-6 h-6 text-[#e60000]" /> {gameTitle}
        </h3>
        <p className="text-xs text-[#e9bcb5] mb-4">Leon Arcade Engine v2.4 • Direct In-Browser Play</p>

        {!gameStarted ? (
          <div className="bg-[#131313] border border-[#353535] rounded-lg p-8 text-center space-y-4 w-full">
            <div className="w-16 h-16 bg-[#e60000]/20 text-[#e60000] rounded-full flex items-center justify-center mx-auto border border-[#e60000]">
              <Play className="w-8 h-8 fill-current ml-1" />
            </div>
            <h4 className="font-display text-xl font-bold text-white uppercase">Pronto para Jogar?</h4>
            <p className="text-xs text-[#e9bcb5] max-w-sm mx-auto">
              Controles: Use as setas <strong className="text-white">← → / A D</strong> para mover a nave e a <strong className="text-white">BARRA DE ESPAÇO</strong> para atirar nos drones inimigos!
            </p>
            <button
              onClick={() => {
                setGameStarted(true);
                setGameOver(false);
                setScore(0);
              }}
              className="btn-primary-leon text-sm px-8 py-3 rounded shadow-[0_0_20px_rgba(230,0,0,0.6)] uppercase font-bold"
            >
              INICIAR PARTIDA
            </button>
          </div>
        ) : gameOver ? (
          <div className="bg-[#131313] border border-[#e60000] rounded-lg p-8 text-center space-y-4 w-full">
            <Trophy className="w-12 h-12 text-[#e60000] mx-auto animate-bounce" />
            <h4 className="font-display text-2xl font-bold text-white uppercase">PARTIDA FINALIZADA!</h4>
            <div className="text-lg font-bold text-amber-400">PONTUAÇÃO TOTAL: {score} PONTOS</div>
            <div className="bg-[#00c853]/20 border border-[#00c853] p-3 rounded text-xs text-[#00c853] font-bold">
              🎉 Recompensa Leon: +{earnedXp} XP adicionados à sua conta!
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  setGameOver(false);
                  setScore(0);
                }}
                className="btn-primary-leon text-xs px-6 py-2.5 rounded flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> JOGAR NOVAMENTE
              </button>
              <button
                onClick={onClose}
                className="btn-secondary-leon text-xs px-6 py-2.5 rounded"
              >
                VOLTAR AO HUB
              </button>
            </div>
          </div>
        ) : (
          <div className="relative">
            <canvas
              ref={canvasRef}
              width={560}
              height={400}
              className="bg-[#0e0e0e] rounded border border-[#e60000]/40 max-w-full"
            />
          </div>
        )}

      </div>
    </div>
  );
};
