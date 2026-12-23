"use client";
import {Printer} from "lucide-react";
export default function Print(){return <button className="button primary" onClick={()=>window.print()}><Printer size={17}/> Print / save PDF</button>}
