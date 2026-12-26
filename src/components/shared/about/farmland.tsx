export function Farmland() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 640 360"
			className="mx-auto mt-2 block w-full max-w-lg lg:absolute lg:right-0 lg:bottom-0 lg:w-[51%] lg:max-w-none"
		>
			<defs>
				<clipPath id="farm-window">
					<path d="M12 360V326a308 308 0 0 1 616 0v34Z" />
				</clipPath>
				<g id="farm-tree">
					<ellipse cy="-38" rx="17" ry="43" fill="#34724c" />
					<path
						d="M0 2v-60m0 38-10-13m10 2 9-13"
						fill="none"
						stroke="#18472e"
						strokeWidth="3"
					/>
				</g>
			</defs>
			<g clipPath="url(#farm-window)">
				<path fill="#dcebd8" d="M0 0h640v360H0z" />
				<circle cx="372" cy="134" r="94" fill="#fff4c7" />
				<circle cx="372" cy="134" r="70" fill="#f5bd56" />
				<path
					fill="#fff9e9"
					d="M98 124q8-19 34-15 21-47 61-7 25-3 38 22Zm317 19q11-13 31-14 29-38 57 0 23-5 33 14Z"
				/>
				<path
					d="M218 74q10-2 17 8 4-11 16-13m4 32q8-3 14 5 3-9 11-10"
					stroke="#245c3a"
					strokeWidth="3"
					strokeLinecap="round"
					fill="none"
				/>
				<path fill="#9bbd82" d="M0 233Q143 106 310 184T640 150V360H0Z" />
				<path fill="#619364" d="M0 241Q176 284 371 188T640 205V360H0Z" />
				<use href="#farm-tree" transform="translate(466 214) scale(1.28)" />
				<use href="#farm-tree" transform="translate(503 217) scale(.87)" />
				<path fill="#ffefc7" d="M313 228v-46l38-32 39 32v46Z" />
				<path fill="#dbac71" d="M390 182h63v46h-63z" />
				<path fill="#a64e2e" d="m351 150 69 1 43 33h-73Z" />
				<path
					d="m304 189 47-39 45 38"
					stroke="#733e2b"
					strokeWidth="7"
					fill="none"
				/>
				<path fill="#284e37" d="M338 228v-35h24v35zm71-37h20v15h-20z" />
				<use href="#farm-tree" transform="translate(280 228)" />
				<use href="#farm-tree" transform="translate(249 229) scale(.7)" />
				<path fill="#efd082" d="M0 272Q395 174 640 234V360H0Z" />
				<path
					fill="#cf8936"
					d="M0 305Q170 233 374 220 156 246 0 341Zm145 55q90-102 253-137Q266 270 229 360Z"
				/>
				<path fill="#76a44a" d="M0 194Q253 216 469 360H0Z" />
				<path fill="#357545" d="M0 215Q236 250 383 360H0Z" />
				<path fill="#245c3a" d="M640 214Q409 230 233 360H640Z" />
				<path
					fill="#93b962"
					d="M640 235Q458 246 288 360h47Q461 268 640 248Zm0 40Q520 280 400 360h63Q548 302 640 293Z"
				/>
				<path fill="#174832" d="M0 264Q190 276 345 360H0Z" />
			</g>
		</svg>
	);
}
