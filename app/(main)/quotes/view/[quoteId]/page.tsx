'use client';

import { Button } from '@/components/button';
import { generateAndOpenPdf } from '@/features/quotes/services/quote-service';
import { OPERATION_CATEGORIES_MOCK, QUOTE_DETAILS_MOCK, RAW_MATERIALS_MOCK } from '@/static/static-data';
import { OrgOperationLineItem } from '@/types/operation';
import { Quote } from '@/types/quote-definition';
import { OrganizationMaterialLineItem } from '@/types/raw-material';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { MdOutlinePrint } from 'react-icons/md';


export default function UserQuoteView() {
    const router = useRouter();
    const [quote, setQuote] = useState<Quote>({} as Quote);
    const params = useParams();
    const quoteId = params?.quoteId as string;
    const [operations, setOperations] = useState<Record<number, OrgOperationLineItem>>({});
    const [materials, setMaterials] = useState<Record<number, OrganizationMaterialLineItem>>({});
    const [loading, setLoading] = useState(false);

    const loadCategories = useCallback(async () => {
        if (operations && Object.keys(operations).length > 0) {
            return;
        }
        const ops = OPERATION_CATEGORIES_MOCK;
        const opsMap: Record<number, OrgOperationLineItem> = {};
        ops.map((op) => {
            opsMap[op.operationId] = op;
        });
        setOperations(opsMap);
    }, []);

    const fetchAllMaterials = useCallback(async () => {
        if (materials && Object.keys(materials).length > 0) {
            return;
        }
        const response = RAW_MATERIALS_MOCK;
        const materialMap: Record<number, OrganizationMaterialLineItem> = {};
        response.map((material) => {
            materialMap[material.materialId] = material;
        });
        setMaterials(materialMap);
    }, []);

    const getQuoteDetails = useCallback(async () => {
        const quoteDetails = QUOTE_DETAILS_MOCK;
        quoteDetails.materials = quoteDetails.materials?.map((material) => ({
            ...material,
            type: materials[material.id]?.name || '',
            grade: materials[material.id]?.grade || '',
        }));

        quoteDetails.operations = quoteDetails.operations?.map((op) => ({
            ...op,
            operationType: operations[op.id]?.operationType || '',
        }));

        quoteDetails.additionalProcesses =
            quoteDetails.additionalProcesses.map((additionalProcess) => ({
                ...additionalProcess,
                category: operations[additionalProcess.id]?.operationType || '',
            }));

        setQuote(quoteDetails);
    }, [materials, operations, quote]);

    useEffect(() => {
        loadCategories();
        fetchAllMaterials();
    }, []);

    useEffect(() => {
        if (
            materials &&
            Object.keys(materials).length > 0 &&
            operations &&
            Object.keys(operations).length > 0
        ) {
            getQuoteDetails();
        }
    }, [materials, operations, quote]);

    const handlePrint = async () => {
        try {
            if (!quote) {
                alert('Quote is missing.');
                return;
            }
            setLoading(true);

            console.log('Generating PDF for quote:', quote);
            console.log('Using operations:', operations);
            console.log('Using materials:', materials);
            await generateAndOpenPdf(quote, operations, materials);
            setLoading(false);
        } catch (error) {
            console.error('Error while generating PDF:', error);
            alert('An error occurred. Please try again.');
            setLoading(false);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-gray-100 flex flex-col items-center py-4">
            <div className="w-full flex justify-end px-8">
                <Button variant="outline" onClick={handlePrint} disabled={loading}>
                    {loading ? 'Generating...' : <><MdOutlinePrint size={20} /> Print</>}
                </Button>
            </div>
            {/* <div className="w-full p-8">
            <QuotePreview
                mode="view"
                onSubmit={handleSubmit}
                onClose={handleClose}
                onEdit={handleEdit}
            />
        </div> */}
        </div>
    );
}
