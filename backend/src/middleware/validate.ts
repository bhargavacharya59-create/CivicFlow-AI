import { Request, Response, NextFunction } from 'express';
import { validationResult, ValidationChain } from 'express-validator';
import { sendValidationError } from '../utils/response';

/**
 * Runs a chain of express-validator rules, then checks for errors.
 * Usage: router.post('/path', validate([body('field').notEmpty()]), controller)
 */
export function validate(chains: ValidationChain[]) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    // Run all chains in parallel
    await Promise.all(chains.map(chain => chain.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      sendValidationError(res, errors.array());
      return;
    }
    next();
  };
}
